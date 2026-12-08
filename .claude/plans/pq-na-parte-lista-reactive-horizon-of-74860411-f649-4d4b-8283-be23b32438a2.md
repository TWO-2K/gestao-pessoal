# Plano: Performance da tela de Lista/Mídias

## Contexto

O usuário relata lentidão na tela de Lista/Mídias: busca, carregamento e abertura do formulário parecem pesados. A investigação (agente Explore + leitura direta de `src/hooks/useMidias.js`, `src/lib/query-client.js` e `src/components/MidiaForm.jsx`) confirmou as causas raiz:

1. **`useMidias` (src/hooks/useMidias.js:32-61)** busca a tabela `lista_midias_catalogo` inteira **e** a tabela `lista_midia_status` inteira (de todos os usuários, não só do visualizado), com `select("*")`, paginando manualmente em blocos de 1000 (`buscarTodasLinhas`, linhas 11-22). Isso roda:
   - No carregamento inicial da página.
   - Após **toda** mutação (`mutationOptions.onSuccess` na linha 63-65 invalida `["midias-catalogo"]`, prefixo que afeta todos os `userId`), incluindo cada item de uma aplicação de status em massa ou importação (um refetch completo por item).
   - Sem `staleTime` configurado (nem no hook, nem no `QueryClient` global em `src/lib/query-client.js`), então qualquer remount também pode disparar novo fetch.
2. **Busca client-side sem debounce**: `busca` (estado em `Midias.jsx`) atualiza a cada tecla e é dependência do `useMemo` `filtradas`, que refiltra/reordena o array `midias` inteiro (todas as mídias, todos os tipos) a cada caractere digitado. O problema não é a falta de `useMemo` (já existe), é o tamanho do dataset sobre o qual ele opera — consequência direta do item 1.
3. **`MidiaForm.jsx:113-117`**: `opcoesFranquias` e `opcoesPai` são recalculados a **cada render** (sem `useMemo`), varrendo o array completo de mídias/franquias a cada tecla digitada em qualquer campo do formulário (toda mudança de campo causa um `set()` → re-render do form inteiro).
4. Checagem de título duplicado em `createOrUpdateMidia` (useMidias.js:129-131) escaneia o array completo em memória — aceitável em tamanho mas reforça a necessidade de não inflar esse array com dados desnecessários.

O objetivo é reduzir o volume de dados buscado/revalidado e eliminar recomputações desnecessárias no formulário, sem mudar o comportamento funcional (status por usuário, filtros, ordenação).

## Mudanças

### 1. `src/hooks/useMidias.js` — reduzir fetch e invalidação
- Trocar `supabase.from("lista_midia_status").select("*")` (linha 37) por uma versão que seleciona apenas as colunas usadas (`midia_id, user_id, status, episodio_atual, observacoes, concluido_em, ordem_planejado, updated_at`) em vez de `*`. Mantém o fetch de todos os usuários (necessário para a coluna "outros usuários" na UI), mas reduz payload.
- Da mesma forma, revisar `select("*")` em `lista_midias_catalogo` (linha 36) e restringir às colunas realmente consumidas pela UI (`Midias.jsx`, `MidiaForm.jsx`, `MidiaDetailSheet.jsx`) — confirmar lista exata antes de aplicar.
- Adicionar `staleTime` (ex.: 30s) e `gcTime` razoável à query `["midias-catalogo", userId]`, já que os dados não mudam com tanta frequência e todo acesso de outro componente ao hook não deve re-disparar fetch completo.
- Nas mutações que fazem múltiplas chamadas (`ordenarPlanejadosMutation`, e o loop de aplicação de status em massa em `Midias.jsx::handleAplicarStatusEmMassa`), evitar invalidar/refetch a cada item individual — invalidar uma única vez ao final do lote. Isso pode exigir que `handleAplicarStatusEmMassa` chame as mutações sem disparar `invalidateQueries` por item (ex.: usar `mutateAsync` sem os `mutationOptions` de invalidação intermediária, invalidando manualmente só ao final) ou agrupar as atualizações em uma única chamada ao backend quando possível.

### 2. `src/components/MidiaForm.jsx` — memoizar opções derivadas
- Envolver `opcoesFranquias` (linha 113) e `opcoesPai` (linhas 115-117) em `useMemo`, com dependências `[franquias]` e `[midias, midia?.id]` respectivamente, para que não sejam recalculados a cada tecla digitada em outros campos do formulário.

### 3. `src/components/TemporadaAnimes.jsx` — memoizar filtro (ajuste menor)
- Envolver o `midias.filter(...)` (linhas 18-21) em `useMemo` com dependência em `midias` (e outras variáveis usadas no filtro), evitando recomputação a cada re-render do componente pai.

### 4. (Opcional, se o tempo permitir) Debounce na busca
- Adicionar um debounce leve (150–250ms) ao `onChange` do campo de busca em `Midias.jsx` antes de atualizar o estado `busca` que alimenta o `useMemo` de filtragem, suavizando a digitação mesmo após a redução do dataset. Não é a causa raiz, mas é uma melhoria de sensação de resposta de baixo risco.

## Fora de escopo
- Mudar a filtragem/busca para server-side (mudança maior de arquitetura, não necessária após reduzir o volume de dados e memoizar corretamente).
- Adicionar índices de banco (`titulo`, `created_at`) — mencionado pelo agente, mas só relevante se a tabela crescer muito; não é a causa da lentidão hoje seguindo os relatos do usuário, pode ser sugerido separadamente.
- Paginação/virtualização da lista renderizada — já existe paginação de 20 itens por página, suficiente.

## Verificação
- Rodar a aplicação localmente (`npm run dev`), abrir a tela de Lista/Mídias.
- Medir qualitativamente: digitar na busca deve filtrar sem travar; abrir o formulário de edição/criação e digitar no título não deve causar lag perceptível.
- Confirmar no painel de rede (DevTools) que uma mutação única (ex.: marcar um item como concluído) gera apenas uma requisição de refetch do catálogo, não uma por item em operações de massa.
- Confirmar que os valores exibidos (status, episódio atual, observações, ordem planejado, contagens) continuam corretos após as mudanças de `select` de colunas.
