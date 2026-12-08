import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import MidiaForm from "@/components/MidiaForm";
import MidiaDetailSheet from "@/components/MidiaDetailSheet";
import MidiaImportDialog from "@/components/MidiaImportDialog";
import MidiaStatusUsuarioMenu from "@/components/MidiaStatusUsuarioMenu";
import { rotuloStatus } from "@/lib/midiaStatus";
import TemporadaAnimes from "@/components/TemporadaAnimes";
import { opcoesTemporada, rotuloTemporada } from "@/lib/temporadas";
import { generoParaLista } from "@/lib/generos";
import { rotuloEpisodios } from "@/lib/episodios";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Clapperboard, Upload, Search, Sparkles, Check, X, ChevronLeft, ChevronRight, Clock, ListTodo, PlayCircle, CheckCircle2, PauseCircle, Lock, List, LayoutGrid, ArrowUp, ArrowDown, ChevronsUp, SlidersHorizontal } from "lucide-react";
import { useMidias } from "@/hooks/useMidias";
import { useFranquias } from "@/hooks/useFranquias";
import { useUsuarios } from "@/hooks/useUsuarios";
import { useViewAs } from "@/lib/ViewAsContext";
import { useUsuarioAtual } from "@/hooks/useUsuarioAtual";
import { useToast } from "@/components/ui/use-toast";

const TIPO_LABEL = { anime: "Anime", ova: "OVA", ona: "ONA", filme: "Filme", especial: "Especial", serie: "Série", game: "Game" };

const TIPO_SLUGS = { animes: "anime", ovas: "ova", onas: "ona", filmes: "filme", especiais: "especial", series: "serie", games: "game" };

const SLUG_POR_TIPO = Object.fromEntries(Object.entries(TIPO_SLUGS).map(([slug, tipo]) => [tipo, slug]));

const TIPO_PLURAL = { anime: "Animes", ova: "OVAs", ona: "ONAs", filme: "Filmes", especial: "Especiais", serie: "Séries", game: "Games" };

const STATUS_STYLE = {
  pendente: "bg-rust-100 text-rust-700",
  planejado: "bg-ink-100 text-ink-500",
  assistindo: "bg-sky-100 text-sky-700",
  concluido: "bg-emerald-100 text-emerald-700",
  pausado: "bg-gold-100 text-gold-700",
};

const STATUS_LABEL = {
  pendente: "Pendente",
  planejado: "Planejado",
  assistindo: "Assistindo",
  concluido: "Concluído",
  pausado: "Pausado",
};

const STATUS_ICON = {
  pendente: Clock,
  planejado: ListTodo,
  assistindo: PlayCircle,
  concluido: CheckCircle2,
  pausado: PauseCircle,
};

const STATUS_CARD_STYLE = {
  pendente: { icon: "text-rust-500", ring: "hover:border-rust-200" },
  planejado: { icon: "text-ink-400", ring: "hover:border-ink-300" },
  assistindo: { icon: "text-sky-500", ring: "hover:border-sky-200" },
  concluido: { icon: "text-emerald-500", ring: "hover:border-emerald-200" },
  pausado: { icon: "text-gold-500", ring: "hover:border-gold-200" },
};

export default function Midias() {
  const { tipoSlug, id } = useParams();
  const navigate = useNavigate();
  const tipoFiltro = tipoSlug ? TIPO_SLUGS[tipoSlug] : "todos";

  const [open, setOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [novoDefaults, setNovoDefaults] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [statusFiltro, setStatusFiltro] = useState("todos");
  const [buscaInput, setBuscaInput] = useState("");
  const [busca, setBusca] = useState("");

  // debounce leve: o campo responde na hora, mas a filtragem (que roda sobre toda a lista) só reage após uma pausa de digitação
  useEffect(() => {
    const id = setTimeout(() => setBusca(buscaInput), 200);
    return () => clearTimeout(id);
  }, [buscaInput]);
  const [tipoFiltroLocal, setTipoFiltroLocal] = useState("todos");
  const tipoEfetivo = tipoFiltro === "todos" ? tipoFiltroLocal : tipoFiltro;
  const ehGame = tipoEfetivo === "game";
  const rotulo = (status) => rotuloStatus(status, tipoEfetivo, STATUS_LABEL);
  const [selecionados, setSelecionados] = useState(new Set());
  const [statusEmMassa, setStatusEmMassa] = useState("");
  // itens ainda sendo gravados em segundo plano (soma de todos os lotes em andamento)
  const [restantesEmMassa, setRestantesEmMassa] = useState(0);
  const { toast } = useToast();
  const [pagina, setPagina] = useState(1);
  const [viewMode, setViewMode] = useState("list");
  const ITENS_POR_PAGINA = 20;
  const [planejadosAberto, setPlanejadosAberto] = useState(() => {
    try { return localStorage.getItem("midias-planejados-aberto") !== "0"; } catch { return true; }
  });
  const [secoesFechadas, setSecoesFechadas] = useState(() => {
    try { return JSON.parse(localStorage.getItem("midias-secoes-fechadas") || "[]"); } catch { return []; }
  });
  const toggleSecao = (chave) =>
    setSecoesFechadas((atual) => {
      const novo = atual.includes(chave) ? atual.filter((c) => c !== chave) : [...atual, chave];
      try { localStorage.setItem("midias-secoes-fechadas", JSON.stringify(novo)); } catch { /* sem storage */ }
      return novo;
    });
  const togglePlanejados = () => {
    setPlanejadosAberto((prev) => {
      try { localStorage.setItem("midias-planejados-aberto", prev ? "0" : "1"); } catch { /* ignore */ }
      return !prev;
    });
  };

  const {
    midias,
    isLoading,
    deleteMidia,
    createOrUpdateMidia,
    createOrUpdateMidiaSilent,
    invalidarCatalogo,
    toggleVisivelApenasAdmin,
    ordenarPlanejados,
    definirStatusUsuario,
  } = useMidias();
  const { franquias, createFranquia } = useFranquias();
  const { usuarios } = useUsuarios();
  const { viewedUserId } = useViewAs();
  const { usuario } = useUsuarioAtual();
  const isAdmin = usuario?.role === "admin";
  // só admin pode definir o status de outro usuário direto da lista
  const definirStatusDe = (midiaId, userId) =>
    isAdmin ? (status) => definirStatusUsuario({ midiaId, userId, status }) : undefined;

  const outrosUsuarios = useMemo(
    () => usuarios.filter((u) => u.ativo && u.id !== viewedUserId && u.participa_lista_compartilhada !== false),
    [usuarios, viewedUserId]
  );

  const franquiaPorId = useMemo(() => Object.fromEntries(franquias.map((f) => [f.id, f.nome])), [franquias]);
  const midiaPorId = useMemo(() => Object.fromEntries(midias.map((m) => [m.id, m])), [midias]);
  const filhosPorPaiId = useMemo(() => {
    const map = {};
    for (const m of midias) {
      if (!m.midia_pai_id) continue;
      if (!map[m.midia_pai_id]) map[m.midia_pai_id] = [];
      map[m.midia_pai_id].push(m);
    }
    return map;
  }, [midias]);

  const temNovidade = useMemo(() => {
    const set = new Set();
    for (const m of midias) {
      if (m.status !== "concluido") continue;
      const filhos = filhosPorPaiId[m.id] || [];
      if (filhos.some((f) => f.status !== "concluido")) {
        set.add(m.id);
      }
    }
    return set;
  }, [midias, filhosPorPaiId]);

  const [somenteNovidades, setSomenteNovidades] = useState(false);
  const [privacidadeFiltro, setPrivacidadeFiltro] = useState("todos");
  const [temporadaFiltro, setTemporadaFiltro] = useState("todas");
  const [franquiaFiltro, setFranquiaFiltro] = useState("todas");
  const [generoFiltro, setGeneroFiltro] = useState("todos");
  const [anoFiltro, setAnoFiltro] = useState("todos");

  const filtradas = useMemo(
    () =>
      midias
        .filter((m) => tipoEfetivo === "todos" ? m.tipo !== "game" : m.tipo === tipoEfetivo)
        .filter((m) => statusFiltro === "todos" || m.status === statusFiltro)
        .filter((m) => !somenteNovidades || temNovidade.has(m.id))
        .filter((m) => temporadaFiltro === "todas" || m.temporada === temporadaFiltro)
        .filter((m) => franquiaFiltro === "todas" || m.franquia_id === franquiaFiltro)
        .filter((m) => generoFiltro === "todos" || generoParaLista(m.genero).includes(generoFiltro))
        .filter((m) => anoFiltro === "todos" || String(m.ano) === anoFiltro)
        .filter((m) => privacidadeFiltro === "todos" || (privacidadeFiltro === "privados" ? m.visivel_apenas_admin : !m.visivel_apenas_admin))
        .filter((m) => m.titulo.toLowerCase().includes(busca.trim().toLowerCase()))
        .sort((a, b) => {
          if (statusFiltro === "concluido") {
            const dataA = a.concluido_em ? new Date(a.concluido_em).getTime() : 0;
            const dataB = b.concluido_em ? new Date(b.concluido_em).getTime() : 0;
            if (dataA !== dataB) return dataB - dataA;
          }
          return a.titulo.localeCompare(b.titulo, "pt-BR");
        }),
    [midias, tipoEfetivo, statusFiltro, busca, somenteNovidades, privacidadeFiltro, temporadaFiltro, franquiaFiltro, generoFiltro, anoFiltro, temNovidade]
  );

  useEffect(() => {
    // ao trocar de aba (animes, games...), os filtros da aba anterior não devem continuar valendo
    setStatusFiltro("todos");
    setSomenteNovidades(false);
    setTemporadaFiltro("todas");
    setFranquiaFiltro("todas");
    setGeneroFiltro("todos");
    setAnoFiltro("todos");
  }, [tipoSlug]);

  useEffect(() => {
    // a seleção é mantida ao filtrar/pesquisar, para marcar itens de buscas diferentes
    setPagina(1);
  }, [tipoEfetivo, statusFiltro, busca, tipoFiltro, privacidadeFiltro, temporadaFiltro, franquiaFiltro, generoFiltro, anoFiltro]);

  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / ITENS_POR_PAGINA));
  const paginaAtual = Math.min(pagina, totalPaginas);
  const paginadas = filtradas.slice((paginaAtual - 1) * ITENS_POR_PAGINA, paginaAtual * ITENS_POR_PAGINA);

  const titulo = tipoFiltro === "todos" ? "Minha Lista" : TIPO_PLURAL[tipoFiltro];

  const escopoMetricas = useMemo(
    () => midias.filter((m) => tipoEfetivo === "todos" ? m.tipo !== "game" : m.tipo === tipoEfetivo),
    [midias, tipoEfetivo]
  );

  // quantos itens cada temporada tem na aba atual (para destacar no filtro)
  const contagemPorTemporada = useMemo(() => {
    const c = {};
    for (const m of escopoMetricas) if (m.temporada) c[m.temporada] = (c[m.temporada] || 0) + 1;
    return c;
  }, [escopoMetricas]);

  // franquias com pelo menos um item na aba atual, ordenadas por nome
  const contagemPorFranquia = useMemo(() => {
    const c = {};
    for (const m of escopoMetricas) if (m.franquia_id) c[m.franquia_id] = (c[m.franquia_id] || 0) + 1;
    return c;
  }, [escopoMetricas]);

  const opcoesFranquiasFiltro = useMemo(
    () =>
      franquias
        .filter((f) => contagemPorFranquia[f.id])
        .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")),
    [franquias, contagemPorFranquia]
  );

  // gêneros com pelo menos um item na aba atual, ordenados por quantidade
  const contagemPorGenero = useMemo(() => {
    const c = {};
    for (const m of escopoMetricas) {
      for (const g of generoParaLista(m.genero)) c[g] = (c[g] || 0) + 1;
    }
    return c;
  }, [escopoMetricas]);

  const opcoesGenerosFiltro = useMemo(
    () => Object.keys(contagemPorGenero).sort((a, b) => contagemPorGenero[b] - contagemPorGenero[a]),
    [contagemPorGenero]
  );

  // anos com pelo menos um item na aba atual, do mais recente para o mais antigo
  const contagemPorAno = useMemo(() => {
    const c = {};
    for (const m of escopoMetricas) if (m.ano) c[m.ano] = (c[m.ano] || 0) + 1;
    return c;
  }, [escopoMetricas]);

  const opcoesAnosFiltro = useMemo(
    () => Object.keys(contagemPorAno).sort((a, b) => Number(b) - Number(a)),
    [contagemPorAno]
  );

  const filtrosExtrasAtivos =
    (temporadaFiltro !== "todas" ? 1 : 0) +
    (franquiaFiltro !== "todas" ? 1 : 0) +
    (generoFiltro !== "todos" ? 1 : 0) +
    (anoFiltro !== "todos" ? 1 : 0) +
    (privacidadeFiltro !== "todos" ? 1 : 0) +
    (somenteNovidades ? 1 : 0);

  const contagemPorStatus = useMemo(() => {
    const map = Object.fromEntries(Object.keys(STATUS_LABEL).map((s) => [s, 0]));
    for (const m of escopoMetricas) {
      if (map[m.status] !== undefined) map[m.status] += 1;
    }
    return map;
  }, [escopoMetricas]);

  const selecionada = id ? midiaPorId[id] || null : null;
  const relacionados = selecionada ? filhosPorPaiId[selecionada.id] || [] : [];
  const paiDaSelecionada = selecionada?.midia_pai_id ? midiaPorId[selecionada.midia_pai_id] : null;

  const irPara = (m) => {
    const slug = SLUG_POR_TIPO[m.tipo];
    navigate(`/midias/${slug}/${m.id}`);
  };

  const fecharPainel = () => {
    navigate(tipoSlug ? `/midias/${tipoSlug}` : "/midias");
  };

  const abrirNovo = () => {
    setNovoDefaults(tipoFiltro !== "todos" ? { tipo: tipoFiltro } : null);
    setOpen(true);
  };

  const handleAddRelatedBatch = async ({ tipo, status, episodio_atual, genero, titulos }) => {
    for (const t of titulos) {
      await createOrUpdateMidiaSilent({
        titulo: t,
        tipo,
        status,
        episodio_atual,
        genero,
        midia_pai_id: selecionada.id,
        franquia_id: selecionada.franquia_id || "",
      });
    }
    invalidarCatalogo();
  };

  const handleSaved = async (formData) => {
    const salvo = await createOrUpdateMidia(formData);
    setOpen(false);
    if (salvo?.id) irPara(salvo);
  };

  const handleSavedNoSheet = async (formData) => {
    await createOrUpdateMidia(formData);
  };

  const handleDelete = () => {
    deleteMidia(deleting.id);
    if (selecionada?.id === deleting.id) fecharPainel();
    setDeleting(null);
  };

  const toggleSelecionado = (idItem, e) => {
    e.stopPropagation();
    setSelecionados((prev) => {
      const novo = new Set(prev);
      if (novo.has(idItem)) novo.delete(idItem);
      else novo.add(idItem);
      return novo;
    });
  };

  const todosSelecionados = filtradas.length > 0 && filtradas.every((m) => selecionados.has(m.id));

  const toggleTodos = () => {
    // mexe só nos itens da busca atual; o que foi marcado em outras buscas continua marcado
    setSelecionados((prev) => {
      const novo = new Set(prev);
      for (const m of filtradas) {
        if (todosSelecionados) novo.delete(m.id);
        else novo.add(m.id);
      }
      return novo;
    });
  };

  // Aplica em segundo plano: limpa a seleção na hora para o usuário seguir marcando outros itens
  const handleAplicarStatusEmMassa = () => {
    if (!statusEmMassa || selecionados.size === 0) return;
    const itens = [...selecionados].map((idItem) => midiaPorId[idItem]).filter(Boolean);
    const status = statusEmMassa;
    setSelecionados(new Set());
    setStatusEmMassa("");
    setRestantesEmMassa((n) => n + itens.length);

    (async () => {
      let falhas = 0;
      for (const item of itens) {
        try {
          await createOrUpdateMidiaSilent({
            id: item.id,
            titulo: item.titulo,
            tipo: item.tipo,
            status,
            episodio_atual: item.episodio_atual ?? "",
            ano: item.ano ?? "",
            genero: item.genero || "",
            observacoes: item.observacoes || "",
            franquia_id: item.franquia_id || "",
            midia_pai_id: item.midia_pai_id || "",
          });
        } catch {
          falhas += 1;
        } finally {
          setRestantesEmMassa((n) => n - 1);
        }
      }
      invalidarCatalogo();
      toast(
        falhas
          ? { variant: "destructive", title: "Status aplicado com falhas", description: `${itens.length - falhas} de ${itens.length} itens atualizados.` }
          : { title: "Status aplicado", description: `${itens.length} ${itens.length === 1 ? "item atualizado" : "itens atualizados"}.` }
      );
    })();
  };

  // Planejados de todos os tipos, na ordem de prioridade definida pelo usuário (sem ordem vai para o fim, A-Z)
  const planejadosOrdenados = useMemo(
    () =>
      midias
        .filter((m) => m.status === "planejado")
        .sort((a, b) => {
          const oa = a.ordem_planejado ?? Infinity;
          const ob = b.ordem_planejado ?? Infinity;
          if (oa !== ob) return oa - ob;
          return a.titulo.localeCompare(b.titulo, "pt-BR");
        }),
    [midias]
  );

  const gruposPainel = useMemo(() => {
    const porStatus = (status) =>
      escopoMetricas
        .filter((m) => m.status === status)
        .sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));
    const visiveis = new Set(escopoMetricas.map((m) => m.id));
    const concluidosRecentes = escopoMetricas
      .filter((m) => m.status === "concluido")
      .sort((a, b) => {
        const dataA = a.concluido_em ? new Date(a.concluido_em).getTime() : 0;
        const dataB = b.concluido_em ? new Date(b.concluido_em).getTime() : 0;
        return dataB - dataA;
      })
      .slice(0, 5);
    // midias já vem da mais nova para a mais antiga (created_at desc)
    const adicionadosRecentes = escopoMetricas.slice(0, 10);
    return [
      { status: "assistindo", label: rotuloStatus("assistindo", tipoEfetivo, STATUS_LABEL), icon: PlayCircle, itens: porStatus("assistindo") },
      { status: "planejado", label: "Planejados", icon: ListTodo, itens: planejadosOrdenados.filter((m) => visiveis.has(m.id)) },
      { status: "adicionado", label: "Últimos adicionados", icon: Sparkles, itens: adicionadosRecentes },
      { status: "concluido", label: tipoEfetivo === "game" ? "Últimos zerados" : "Últimos concluídos", icon: CheckCircle2, itens: concluidosRecentes },
    ];
  }, [escopoMetricas, planejadosOrdenados, tipoEfetivo]);

  // acao: "topo" | "cima" | "baixo" — move dentro da lista completa, respeitando o filtro de tipo visível
  const moverPlanejado = (midiaId, acao) => {
    const visiveis = new Set(escopoMetricas.map((m) => m.id));
    const ids = planejadosOrdenados.map((m) => m.id);
    const pos = ids.indexOf(midiaId);
    if (pos === -1) return;
    ids.splice(pos, 1);
    let destino = 0;
    if (acao === "cima") {
      let i = pos - 1;
      while (i >= 0 && !visiveis.has(ids[i])) i--;
      destino = Math.max(i, 0);
    } else if (acao === "baixo") {
      let i = pos;
      while (i < ids.length && !visiveis.has(ids[i])) i++;
      destino = Math.min(i + 1, ids.length);
    }
    ids.splice(destino, 0, midiaId);
    ordenarPlanejados(ids);
  };

  const formatarDataConcluido = (iso) =>
    iso ? new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit" }) : null;

  return (
    <div>
      <PageHeader
        title={titulo}
        subtitle={ehGame ? "Jogos que você está jogando ou quer jogar" : "Animes, séries e filmes que você está acompanhando"}
      />

      {!ehGame && <TemporadaAnimes midias={midias} />}

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-5">
        {Object.keys(STATUS_LABEL).map((status) => {
          const Icone = STATUS_ICON[status];
          const ativo = statusFiltro === status;
          const estilo = STATUS_CARD_STYLE[status];
          return (
            <button
              key={status}
              onClick={() => setStatusFiltro((s) => (s === status ? "todos" : status))}
              className={`text-left rounded-2xl border bg-white px-4 py-3 transition-colors ${estilo.ring} ${ativo ? "border-ink-900 ring-1 ring-ink-900" : "border-ink-200"}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-400">{rotulo(status)}</span>
                <Icone className={`h-4 w-4 ${estilo.icon}`} />
              </div>
              <p className="font-display text-2xl font-medium tracking-tight text-ink-900 mt-1.5 tabular-nums">
                {contagemPorStatus[status]}
              </p>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-3">
        <div className="relative w-full sm:w-auto sm:flex-1 sm:min-w-[320px] sm:max-w-xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
          <Input
            value={buscaInput}
            onChange={(e) => setBuscaInput(e.target.value)}
            placeholder="Pesquisar por título..."
            className="pl-9 h-10 text-base sm:text-sm"
          />
        </div>
        <div className="hidden sm:block sm:flex-1" />
        {tipoFiltro === "todos" && (
          <Select value={tipoFiltroLocal} onValueChange={setTipoFiltroLocal}>
            <SelectTrigger className="w-[calc(50%-0.25rem)] sm:w-[180px]">
              <SelectValue placeholder="Tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos os tipos</SelectItem>
              {Object.entries(TIPO_LABEL).map(([value, label]) => (
                <SelectItem key={value} value={value}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        <Select value={statusFiltro} onValueChange={setStatusFiltro}>
          <SelectTrigger className="w-[calc(50%-0.25rem)] sm:w-[180px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos os status</SelectItem>
            {Object.keys(STATUS_LABEL).map((value) => (
              <SelectItem key={value} value={value}>{rotulo(value)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          variant={statusFiltro === "concluido" ? "default" : "outline"}
          onClick={() => setStatusFiltro((s) => (s === "concluido" ? "todos" : "concluido"))}
          className={statusFiltro === "concluido" ? "" : "text-emerald-700 border-emerald-200"}
        >
          <Check className="h-4 w-4 mr-1.5" /> {ehGame ? "Zerados" : "Assistidos"}
        </Button>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className={filtrosExtrasAtivos > 0 ? "border-ink-900 text-ink-900" : ""}>
              <SlidersHorizontal className="h-4 w-4 mr-1.5" /> Mais filtros
              {filtrosExtrasAtivos > 0 && (
                <span className="ml-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink-900 px-1 text-[11px] font-semibold text-white">
                  {filtrosExtrasAtivos}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-72 space-y-3">
            {!ehGame && (
              <Select value={temporadaFiltro} onValueChange={setTemporadaFiltro}>
                <SelectTrigger><SelectValue placeholder="Temporada" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas as temporadas</SelectItem>
                  {opcoesTemporada().map((o) => {
                    const qtd = contagemPorTemporada[o.value] || 0;
                    return (
                      <SelectItem key={o.value} value={o.value}>
                        <span className={qtd ? "font-semibold" : "text-ink-400"}>
                          {o.label}{qtd > 0 && ` (${qtd})`}
                        </span>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            )}
            {opcoesFranquiasFiltro.length > 0 && (
              <Select value={franquiaFiltro} onValueChange={setFranquiaFiltro}>
                <SelectTrigger><SelectValue placeholder="Franquia" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas as franquias</SelectItem>
                  {opcoesFranquiasFiltro.map((f) => (
                    <SelectItem key={f.id} value={f.id}>
                      {f.nome} ({contagemPorFranquia[f.id]})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            {opcoesGenerosFiltro.length > 0 && (
              <Select value={generoFiltro} onValueChange={setGeneroFiltro}>
                <SelectTrigger><SelectValue placeholder="Gênero" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os gêneros</SelectItem>
                  {opcoesGenerosFiltro.map((g) => (
                    <SelectItem key={g} value={g}>{g} ({contagemPorGenero[g]})</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            {opcoesAnosFiltro.length > 0 && (
              <Select value={anoFiltro} onValueChange={setAnoFiltro}>
                <SelectTrigger><SelectValue placeholder="Ano" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os anos</SelectItem>
                  {opcoesAnosFiltro.map((a) => (
                    <SelectItem key={a} value={a}>{a} ({contagemPorAno[a]})</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            {isAdmin && (
              <Select value={privacidadeFiltro} onValueChange={setPrivacidadeFiltro}>
                <SelectTrigger><SelectValue placeholder="Privacidade" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Privados e públicos</SelectItem>
                  <SelectItem value="privados">Só privados</SelectItem>
                  <SelectItem value="publicos">Só públicos</SelectItem>
                </SelectContent>
              </Select>
            )}
            {!ehGame && temNovidade.size > 0 && (
              <Button
                variant={somenteNovidades ? "default" : "outline"}
                onClick={() => setSomenteNovidades((v) => !v)}
                className={`w-full ${somenteNovidades ? "" : "text-sky-700 border-sky-200"}`}
              >
                <Sparkles className="h-4 w-4 mr-1.5" /> Novidades ({temNovidade.size})
              </Button>
            )}
          </PopoverContent>
        </Popover>
        <Button variant="outline" onClick={() => setImportOpen(true)}>
          <Upload className="h-4 w-4 mr-1.5" /> Importar
        </Button>
        <Button onClick={abrirNovo}>
          <Plus className="h-4 w-4 mr-1.5" /> Novo
        </Button>
        <div className="flex items-center gap-0.5 rounded-xl border border-ink-200 p-0.5">
          <button
            onClick={() => setViewMode("list")}
            title="Visualização em lista"
            className={`rounded-lg p-1.5 transition-colors ${viewMode === "list" ? "bg-ink-900 text-white" : "text-ink-400 hover:text-ink-900"}`}
          >
            <List className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode("card")}
            title="Visualização em cards"
            className={`rounded-lg p-1.5 transition-colors ${viewMode === "card" ? "bg-ink-900 text-white" : "text-ink-400 hover:text-ink-900"}`}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
        </div>
      </div>

      {restantesEmMassa > 0 && (
        <div className="mb-3 rounded-xl border border-ink-200 bg-ink-50 px-3 py-2 text-sm text-ink-600">
          Aplicando status em segundo plano… faltam {restantesEmMassa} {restantesEmMassa === 1 ? "item" : "itens"}.
        </div>
      )}

      {selecionados.size > 0 && (
        <div className="flex items-center gap-2 mb-3 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2">
          <span className="text-sm text-sky-800 font-medium">
            {selecionados.size} {selecionados.size === 1 ? "selecionado" : "selecionados"}
          </span>
          <div className="flex-1" />
          <Select value={statusEmMassa} onValueChange={setStatusEmMassa}>
            <SelectTrigger className="w-[180px] bg-white">
              <SelectValue placeholder="Mudar status para..." />
            </SelectTrigger>
            <SelectContent>
              {Object.keys(STATUS_LABEL).map((value) => (
                <SelectItem key={value} value={value}>{rotulo(value)}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            size="sm"
            onClick={handleAplicarStatusEmMassa}
            disabled={!statusEmMassa}
          >
            Aplicar
          </Button>
          <button
            onClick={() => setSelecionados(new Set())}
            className="p-1.5 text-sky-700 hover:text-sky-900"
            title="Limpar seleção"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="flex items-start gap-4">
      <div className="min-w-0 flex-1">
      {isLoading ? (
        <div className="text-ink-400 text-sm">Carregando...</div>
      ) : filtradas.length === 0 ? (
        <div className="text-center py-20 text-ink-400">
          <Clapperboard className="h-10 w-10 mx-auto mb-3 opacity-40" />
          <p>Nada por aqui ainda.</p>
        </div>
      ) : viewMode === "card" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {paginadas.map((m) => (
            <div
              key={m.id}
              onClick={() => irPara(m)}
              className={`cursor-pointer rounded-2xl border bg-white p-4 transition-colors hover:border-ink-300 ${selecionados.has(m.id) ? "bg-sky-50 border-sky-200" : "border-ink-200"}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0" onClick={(e) => toggleSelecionado(m.id, e)}>
                  <Checkbox checked={selecionados.has(m.id)} onCheckedChange={() => {}} />
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {temNovidade.has(m.id) && (
                    <span
                      title="Tem temporada/relacionado novo desde que você concluiu"
                      className="flex-shrink-0 flex items-center gap-0.5 text-[10px] font-medium rounded-full bg-sky-100 text-sky-700 px-1.5 py-0.5"
                    >
                      <Sparkles className="h-2.5 w-2.5" /> Novo
                    </span>
                  )}
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); toggleVisivelApenasAdmin({ id: m.id, visivel_apenas_admin: !m.visivel_apenas_admin }); }}
                      title={m.visivel_apenas_admin ? "Visível só para admin — clique para tornar público" : "Marcar como visível só para admin"}
                      className={`flex h-5 w-5 items-center justify-center rounded border transition-colors ${
                        m.visivel_apenas_admin
                          ? "bg-ink-900 border-ink-900 text-white"
                          : "border-ink-200 text-transparent hover:border-ink-300"
                      }`}
                    >
                      <Lock className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
              <p className="mt-2 font-medium text-ink-900 break-words">{m.titulo}</p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1.5 text-xs text-ink-400">
                <span>{TIPO_LABEL[m.tipo]}</span>
                {m.temporada && <span>· {rotuloTemporada(m.temporada)}</span>}
                {!["filme", "especial", "game"].includes(m.tipo) && rotuloEpisodios(m) && (
                  <span>{rotuloEpisodios(m)}</span>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 mt-2.5">
                <span className={`text-[11px] font-medium rounded-full px-2 py-0.5 ${STATUS_STYLE[m.status]}`}>
                  {rotuloStatus(m.status, m.tipo, STATUS_LABEL)}
                </span>
                {outrosUsuarios.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1">
                    {outrosUsuarios.map((u) => {
                      const st = m.statusPorUsuario?.[u.id]?.status || "pendente";
                      return (
                        <MidiaStatusUsuarioMenu key={u.id} status={st} tipo={m.tipo} onChange={definirStatusDe(m.id, u.id)}>
                          <span
                            title={`${u.nome}: ${rotuloStatus(st, m.tipo, STATUS_LABEL)}`}
                            className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-semibold uppercase ${STATUS_STYLE[st]}`}
                          >
                            {u.nome.trim().charAt(0)}
                          </span>
                        </MidiaStatusUsuarioMenu>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-ink-200 bg-white overflow-hidden">
          <div className="overflow-x-auto scroll-fino">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink-100 text-[11px] font-semibold uppercase tracking-wide text-ink-400">
                  <th className="w-10 px-4 py-2.5">
                    <Checkbox checked={todosSelecionados} onCheckedChange={toggleTodos} />
                  </th>
                  <th className="text-left px-4 py-2.5">Nome</th>
                  <th className="text-left px-4 py-2.5">Tipo</th>
                  <th className="text-left px-4 py-2.5">Episódio</th>
                  <th className="text-left px-4 py-2.5">Status</th>
                  {outrosUsuarios.length > 0 && <th className="text-left px-4 py-2.5">Outros</th>}
                  {isAdmin && <th className="w-10 px-4 py-2.5" title="Visível apenas para admin" />}
                </tr>
              </thead>
              <tbody>
                {paginadas.map((m) => (
                  <tr
                    key={m.id}
                    onClick={() => irPara(m)}
                    className={`border-b border-ink-50 last:border-b-0 hover:bg-ink-50 cursor-pointer transition-colors ${selecionados.has(m.id) ? "bg-sky-50" : ""}`}
                  >
                    <td className="px-4 py-2.5" onClick={(e) => toggleSelecionado(m.id, e)}>
                      <Checkbox checked={selecionados.has(m.id)} onCheckedChange={() => {}} />
                    </td>
                    <td className="px-4 py-2.5 text-ink-900 max-w-[360px]">
                      <div className="flex items-start gap-1.5">
                        <span className="break-words">{m.titulo}</span>
                        {temNovidade.has(m.id) && (
                          <span
                            title="Tem temporada/relacionado novo desde que você concluiu"
                            className="flex-shrink-0 flex items-center gap-0.5 text-[10px] font-medium rounded-full bg-sky-100 text-sky-700 px-1.5 py-0.5"
                          >
                            <Sparkles className="h-2.5 w-2.5" /> Novo
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-ink-500">{TIPO_LABEL[m.tipo]}{m.temporada ? ` · ${rotuloTemporada(m.temporada)}` : ""}</td>
                    <td className="px-4 py-2.5 text-ink-500 tabular-nums">
                      {["filme", "especial", "game"].includes(m.tipo) ? "-" : m.episodio_atual != null || m.episodios != null ? `${m.episodio_atual ?? 0}${m.episodios != null ? `/${m.episodios}` : ""}` : "-"}
                    </td>
                    <td className="px-4 py-2.5">
                      <span className={`text-[11px] font-medium rounded-full px-2 py-0.5 ${STATUS_STYLE[m.status]}`}>
                        {rotuloStatus(m.status, m.tipo, STATUS_LABEL)}
                      </span>
                    </td>
                    {outrosUsuarios.length > 0 && (
                      <td className="px-4 py-2.5">
                        <div className="flex flex-wrap items-center gap-1">
                          {outrosUsuarios.map((u) => {
                            const st = m.statusPorUsuario?.[u.id]?.status || "pendente";
                            return (
                              <MidiaStatusUsuarioMenu key={u.id} status={st} tipo={m.tipo} onChange={definirStatusDe(m.id, u.id)}>
                                <span
                                  title={`${u.nome}: ${rotuloStatus(st, m.tipo, STATUS_LABEL)}`}
                                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-semibold uppercase ${STATUS_STYLE[st]}`}
                                >
                                  {u.nome.trim().charAt(0)}
                                </span>
                              </MidiaStatusUsuarioMenu>
                            );
                          })}
                        </div>
                      </td>
                    )}
                    {isAdmin && (
                      <td className="px-4 py-2.5" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => toggleVisivelApenasAdmin({ id: m.id, visivel_apenas_admin: !m.visivel_apenas_admin })}
                          title={m.visivel_apenas_admin ? "Visível só para admin — clique para tornar público" : "Marcar como visível só para admin"}
                          className={`flex h-5 w-5 items-center justify-center rounded border transition-colors ${
                            m.visivel_apenas_admin
                              ? "bg-ink-900 border-ink-900 text-white"
                              : "border-ink-200 text-transparent hover:border-ink-300"
                          }`}
                        >
                          <Lock className="h-3 w-3" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      </div>
    <aside
      className={`hidden xl:block relative self-stretch min-h-[16rem] flex-shrink-0 rounded-2xl border border-ink-200 bg-white transition-[width] duration-200 ${planejadosAberto ? "w-72" : "w-12"}`}
    >
      <button
        onClick={togglePlanejados}
        title={planejadosAberto ? "Recolher painel" : "Mostrar painel"}
        aria-label={planejadosAberto ? "Recolher painel" : "Mostrar painel"}
        className="absolute -left-3 top-9 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-400 hover:text-ink-900 hover:border-ink-300 transition-colors"
      >
        {planejadosAberto ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
      </button>

      {planejadosAberto ? (
        <div className="scroll-fino absolute inset-0 overflow-y-auto rounded-2xl pb-2">
          {gruposPainel.map((g) => (
            <section key={g.status}>
              <button
                onClick={() => toggleSecao(g.status)}
                aria-expanded={!secoesFechadas.includes(g.status)}
                className="flex w-full items-center justify-between px-5 py-4 mb-1 border-b border-ink-100 hover:bg-ink-50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <ChevronRight className={`h-3.5 w-3.5 text-ink-400 transition-transform ${secoesFechadas.includes(g.status) ? "" : "rotate-90"}`} />
                  <g.icon className="h-4 w-4 text-ink-400" />
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-400">{g.label}</span>
                </div>
                <span className="rounded-full bg-ink-100 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-ink-500">
                  {g.itens.length}
                </span>
              </button>
              {secoesFechadas.includes(g.status) ? null : g.itens.length === 0 ? (
                <p className="px-5 py-4 text-xs text-ink-400">Nada por aqui.</p>
              ) : (
                <ul className="px-2 pb-2 space-y-0.5">
                  {g.itens.map((m, idx) => (
                    <li key={m.id} className="group relative">
                      <button
                        onClick={() => irPara(m)}
                        title={m.titulo}
                        className="w-full rounded-lg px-2.5 py-2 text-left text-ink-900 hover:bg-ink-50 transition-colors"
                      >
                        <p className="text-sm leading-snug break-words">{m.titulo}</p>
                        <p className="text-[10px] uppercase tracking-wide text-ink-400">
                          {[
                            tipoEfetivo === "todos" ? TIPO_LABEL[m.tipo] : null,
                            g.status === "adicionado" ? formatarDataConcluido(m.created_at) : null,
                            g.status === "assistindo" && !["filme", "especial", "game"].includes(m.tipo) && m.episodio_atual != null
                              ? rotuloEpisodios(m)
                              : null,
                            g.status === "concluido" ? formatarDataConcluido(m.concluido_em) : null,
                          ].filter(Boolean).join(" · ")}
                        </p>
                      </button>
                      {g.status === "planejado" && (
                        <div className="absolute right-1 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center gap-0.5 rounded-md bg-white/95 border border-ink-200 p-0.5 shadow-sm">
                          <button
                            onClick={() => moverPlanejado(m.id, "topo")}
                            disabled={idx === 0}
                            title="Prioridade (mover para o topo)"
                            className="p-1 text-ink-400 hover:text-ink-900 disabled:opacity-30 disabled:hover:text-ink-400"
                          >
                            <ChevronsUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => moverPlanejado(m.id, "cima")}
                            disabled={idx === 0}
                            title="Subir"
                            className="p-1 text-ink-400 hover:text-ink-900 disabled:opacity-30 disabled:hover:text-ink-400"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => moverPlanejado(m.id, "baixo")}
                            disabled={idx === g.itens.length - 1}
                            title="Descer"
                            className="p-1 text-ink-400 hover:text-ink-900 disabled:opacity-30 disabled:hover:text-ink-400"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-3 text-ink-500">
          {gruposPainel.map((g) => (
            <div key={g.status} title={g.label} className="flex flex-col items-center gap-1">
              <g.icon className="h-[18px] w-[18px] text-ink-400" />
              <span className="text-[11px] font-semibold tabular-nums">{g.itens.length}</span>
            </div>
          ))}
        </div>
      )}
    </aside>
      </div>
      {!isLoading && filtradas.length > 0 && totalPaginas > 1 && (
        <div className="flex items-center justify-between mt-3 text-sm text-ink-500">
          <span>
            Página {paginaAtual} de {totalPaginas} · {filtradas.length} itens
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPagina((p) => Math.max(1, p - 1))}
              disabled={paginaAtual === 1}
              className="p-1.5 rounded-lg border border-ink-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-ink-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPagina((p) => Math.min(totalPaginas, p + 1))}
              disabled={paginaAtual === totalPaginas}
              className="p-1.5 rounded-lg border border-ink-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-ink-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <MidiaDetailSheet
        midia={selecionada}
        midias={midias}
        franquias={franquias}
        franquiaPorId={franquiaPorId}
        relacionados={relacionados}
        pai={paiDaSelecionada}
        onOpenChange={(v) => !v && fecharPainel()}
        onSave={handleSavedNoSheet}
        onDelete={(m) => (filhosPorPaiId[m.id]?.length ? null : setDeleting(m))}
        onCreateFranquia={createFranquia}
        onSelectMidia={(midiaId) => irPara(midiaPorId[midiaId])}
        onAddRelatedBatch={handleAddRelatedBatch}
        onSetStatusUsuario={isAdmin ? (userId, status) => definirStatusUsuario({ midiaId: selecionada.id, userId, status }) : undefined}
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>Novo item</DialogTitle></DialogHeader>
          <MidiaForm
            midia={null}
            midias={midias}
            franquias={franquias}
            defaults={novoDefaults}
            onCreateFranquia={createFranquia}
            onSaved={handleSaved}
            onCancel={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>

      <MidiaImportDialog
        open={importOpen}
        onOpenChange={setImportOpen}
        midias={midias}
        createOrUpdateMidia={createOrUpdateMidiaSilent}
        invalidarCatalogo={invalidarCatalogo}
      />

      <Dialog open={!!deleting} onOpenChange={(v) => !v && setDeleting(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Excluir item</DialogTitle></DialogHeader>
          <p className="text-sm text-ink-500">Excluir "{deleting?.titulo}" da sua lista?</p>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setDeleting(null)}>Cancelar</Button>
            <Button variant="destructive" onClick={handleDelete}>Excluir</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
