import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useViewAs } from "@/lib/ViewAsContext";
import { useUsuarios } from "@/hooks/useUsuarios";
import { supabase } from "@/lib/supabaseClient";
import { semAcento } from "@/lib/text";

const normalizarTitulo = (titulo) => semAcento(String(titulo || "").trim().toLowerCase());

const PAGE_SIZE = 1000;

async function buscarTodasLinhas(query) {
  let linhas = [];
  let from = 0;
  while (true) {
    const { data, error } = await query.range(from, from + PAGE_SIZE - 1);
    if (error) throw new Error(error.message);
    linhas = linhas.concat(data);
    if (data.length < PAGE_SIZE) break;
    from += PAGE_SIZE;
  }
  return linhas;
}

export function useMidias() {
  const queryClient = useQueryClient();
  const { viewedUserId } = useViewAs();
  const { usuarios } = useUsuarios();
  const userId = viewedUserId;
  // quem não participa do catálogo compartilhado tem sua própria Lista, independente das outras
  const participaCompartilhada = usuarios.find((u) => u.id === userId)?.participa_lista_compartilhada !== false;

  const { data: midias = [], isLoading } = useQuery({
    queryKey: ["midias-catalogo", userId],
    queryFn: async () => {
      const [catalogo, statusRows] = await Promise.all([
        buscarTodasLinhas(supabase.from("lista_midias_catalogo").select("*").order("created_at", { ascending: false }).order("id", { ascending: false })),
        buscarTodasLinhas(
          supabase
            .from("lista_midia_status")
            .select("midia_id, user_id, status, episodio_atual, observacoes, concluido_em, ordem_planejado")
        ),
      ]);

      const statusPorMidia = {};
      for (const s of statusRows) {
        if (!statusPorMidia[s.midia_id]) statusPorMidia[s.midia_id] = {};
        statusPorMidia[s.midia_id][s.user_id] = s;
      }

      return catalogo.map((m) => {
        const statusPorUsuario = statusPorMidia[m.id] || {};
        const meuStatus = statusPorUsuario[userId];
        return {
          ...m,
          status: meuStatus?.status || "pendente",
          episodio_atual: meuStatus?.episodio_atual ?? null,
          observacoes: meuStatus?.observacoes ?? null,
          concluido_em: meuStatus?.concluido_em ?? null,
          ordem_planejado: meuStatus?.ordem_planejado ?? null,
          statusPorUsuario,
        };
      });
    },
    enabled: !!userId,
    staleTime: 30_000,
    gcTime: 5 * 60_000,
  });

  const mutationOptions = {
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["midias-catalogo"] }),
  };

  // para loops de atualização em massa: não invalida (refetch completo) a cada item,
  // quem chama deve invalidar manualmente uma única vez ao final do lote
  const invalidarCatalogo = () => queryClient.invalidateQueries({ queryKey: ["midias-catalogo"] });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const { error } = await supabase.from("lista_midias_catalogo").delete().match({ id });
      if (error) throw new Error(error.message);
    },
    ...mutationOptions,
  });

  const toggleVisivelApenasAdminMutation = useMutation({
    mutationFn: async ({ id, visivel_apenas_admin }) => {
      const { error } = await supabase
        .from("lista_midias_catalogo")
        .update({ visivel_apenas_admin })
        .match({ id });
      if (error) throw new Error(error.message);
    },
    ...mutationOptions,
  });

  // ids na nova ordem; grava a posição de cada item planejado (0 = maior prioridade)
  const ordenarPlanejadosMutation = useMutation({
    mutationFn: async (idsOrdenados) => {
      const atuais = Object.fromEntries(midias.map((m) => [m.id, m.ordem_planejado]));
      const alterados = idsOrdenados
        .map((midiaId, idx) => ({ midiaId, idx }))
        .filter(({ midiaId, idx }) => atuais[midiaId] !== idx);
      const resultados = await Promise.all(
        alterados.map(({ midiaId, idx }) =>
          supabase
            .from("lista_midia_status")
            .update({ ordem_planejado: idx })
            .match({ midia_id: midiaId, user_id: userId })
        )
      );
      const erro = resultados.find((r) => r.error)?.error;
      if (erro) throw new Error(erro.message);
    },
    ...mutationOptions,
  });

  // Admin define o status de outro usuário; mexe só em status/concluido_em, preservando episódio e observações dele
  const definirStatusUsuarioMutation = useMutation({
    mutationFn: async ({ midiaId, userId: alvoId, status }) => {
      const anterior = midias.find((m) => m.id === midiaId)?.statusPorUsuario?.[alvoId];
      const { error } = await supabase.from("lista_midia_status").upsert(
        {
          midia_id: midiaId,
          user_id: alvoId,
          status,
          updated_at: new Date().toISOString(),
          concluido_em: status === "concluido" ? anterior?.concluido_em || new Date().toISOString() : null,
        },
        { onConflict: "midia_id,user_id" }
      );
      if (error) throw new Error(error.message);
    },
    ...mutationOptions,
  });

  const salvarMidia = async (form) => {
    const tituloNormalizado = normalizarTitulo(form.titulo);
    const duplicata = midias.find(
      (m) => m.id !== form.id && m.tipo === form.tipo && normalizarTitulo(m.titulo) === tituloNormalizado
    );
    if (duplicata) {
      throw new Error(`Já existe um(a) "${form.tipo}" com o título "${form.titulo}".`);
    }

    const catalogoPayload = {
      titulo: form.titulo,
      tipo: form.tipo,
      ano: form.ano === "" || form.ano === null || form.ano === undefined ? null : Number(form.ano),
      genero: form.genero || null,
      franquia_id: form.franquia_id || null,
      midia_pai_id: form.midia_pai_id || null,
    };
    // quem não informa temporada (ex.: mudança de status em massa) não deve apagar a que já existe
    if (form.temporada !== undefined) catalogoPayload.temporada = form.temporada || null;
    // idem para o total de episódios
    if (form.episodios !== undefined) catalogoPayload.episodios = form.episodios === "" || form.episodios === null ? null : Number(form.episodios);
    if (form.visivel_apenas_admin !== undefined) {
      catalogoPayload.visivel_apenas_admin = !!form.visivel_apenas_admin;
    }

    let catalogoId = form.id;
    if (catalogoId) {
      const { error } = await supabase.from("lista_midias_catalogo").update(catalogoPayload).match({ id: catalogoId });
      if (error) throw new Error(error.message);
    } else {
      const payload = participaCompartilhada ? catalogoPayload : { ...catalogoPayload, user_id: userId };
      const { data, error } = await supabase.from("lista_midias_catalogo").insert(payload).select().single();
      if (error) throw new Error(error.message);
      catalogoId = data.id;
    }

    const statusAnterior = midias.find((m) => m.id === catalogoId)?.status;
    const jaEstavaConcluido = statusAnterior === "concluido";
    const concluidoAgora = form.status === "concluido";

    const statusPayload = {
      midia_id: catalogoId,
      user_id: userId,
      status: form.status,
      episodio_atual: form.episodio_atual === "" || form.episodio_atual === null || form.episodio_atual === undefined ? null : Number(form.episodio_atual),
      observacoes: form.observacoes || null,
      updated_at: new Date().toISOString(),
      concluido_em: concluidoAgora ? (jaEstavaConcluido ? midias.find((m) => m.id === catalogoId)?.concluido_em : new Date().toISOString()) : null,
    };
    const { error: statusError } = await supabase
      .from("lista_midia_status")
      .upsert(statusPayload, { onConflict: "midia_id,user_id" });
    if (statusError) throw new Error(statusError.message);

    return { id: catalogoId, ...catalogoPayload, status: form.status };
  };

  const createOrUpdateMutation = useMutation({
    mutationFn: salvarMidia,
    ...mutationOptions,
  });

  // usada em loops de aplicação em massa: não invalida o catálogo a cada item
  const createOrUpdateSilentMutation = useMutation({
    mutationFn: salvarMidia,
  });

  return {
    midias,
    isLoading,
    deleteMidia: deleteMutation.mutate,
    createOrUpdateMidia: createOrUpdateMutation.mutateAsync,
    createOrUpdateMidiaSilent: createOrUpdateSilentMutation.mutateAsync,
    invalidarCatalogo,
    toggleVisivelApenasAdmin: toggleVisivelApenasAdminMutation.mutate,
    ordenarPlanejados: ordenarPlanejadosMutation.mutate,
    definirStatusUsuario: definirStatusUsuarioMutation.mutate,
  };
}
