# Adicionar seletor de Franquia/Universo no formulário de mídia

## Contexto

O usuário quer agrupar filmes (e outras mídias) por universo/franquia, como DC ou Marvel. O banco já tem tudo pronto para isso: a tabela `lista_franquias` e o campo `franquia_id` em `lista_midias_catalogo`, com hook `useFranquias` (CRUD completo) e os dados já passados para `MidiaForm` via `franquias`/`onCreateFranquia` em `src/pages/Midias.jsx:877-879` e `src/components/MidiaDetailSheet.jsx:202-203`. Só falta: `MidiaForm.jsx` não declara esses props nem renderiza nenhum seletor, então hoje é impossível vincular uma franquia a um item pela UI (o campo só é exibido, somente leitura, em `MidiaDetailSheet.jsx:163-168`).

`tipo` continua sendo só o formato (filme/série/anime/...) — franquia é um agrupamento ortogonal, válido para qualquer tipo.

## Mudança

Arquivo: `src/components/MidiaForm.jsx`

1. Aceitar os novos props: `franquias = []` e `onCreateFranquia`.
2. Adicionar um `Select` de "Franquia/Universo" (mesmo padrão visual do `Select` de "Faz parte de" já existente), com:
   - opção "Nenhuma" (valor sentinela, reaproveitando o padrão `SEM_PAI`/similar)
   - uma opção por item de `franquias`, ordenada por nome
3. Adicionar uma forma simples de criar franquia nova sem sair do formulário: um botão "+ Nova franquia" abaixo do Select que revela um `Input` + botão "Criar"; ao confirmar, chama `onCreateFranquia(nome)`, seleciona a franquia recém-criada no form (`set("franquia_id", nova.id)`) e fecha o mini-formulário. Isso segue o mesmo princípio dos outros selects do formulário (sem introduzir biblioteca nova).
4. Incluir `franquia_id` no `handleSubmit` (já está no estado via `EMPTY`, só precisa não ser removido) e tratar o valor sentinela "nenhuma" como `""` ao salvar, igual ao tratamento de `midia_pai_id`.

Nenhuma mudança de schema/banco é necessária — `franquia_id` já existe e já é persistido por `useMidias.js:141`.

## Verificação

- Rodar o app localmente (`npm run dev` ou equivalente) e abrir a lista de mídias.
- Criar um novo item do tipo "Filme", selecionar "+ Nova franquia", criar "Marvel", confirmar que é selecionada automaticamente, salvar.
- Reabrir o item (via `MidiaDetailSheet`) e confirmar que a franquia "Marvel" aparece tanto no cabeçalho de detalhes quanto já pré-selecionada no formulário de edição.
- Criar um segundo filme e vincular à mesma franquia "Marvel" (selecionando-a na lista, sem criar de novo).
- Confirmar que um item do tipo "Anime" também pode ser vinculado a uma franquia normalmente (campo não é exclusivo de filme).
