import { rotuloStatus } from "@/lib/midiaStatus";
import React, { useState, useEffect, useMemo } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { useToast } from "@/components/ui/use-toast";
import GeneroSelect from "@/components/GeneroSelect";
import { generoParaLista, listaParaGenero } from "@/lib/generos";
import { TIPOS_COM_TEMPORADA, opcoesTemporada } from "@/lib/temporadas";
import { semAcento } from "@/lib/text";

// catálogo compartilhado pode ter centenas/milhares de itens: nunca renderizar todos de uma vez num dropdown
const MAX_OPCOES_PAI_VISIVEIS = 50;

const TIPOS = [
  { value: "anime", label: "Anime" },
  { value: "ova", label: "OVA" },
  { value: "ona", label: "ONA" },
  { value: "filme", label: "Filme" },
  { value: "especial", label: "Especial" },
  { value: "serie", label: "Série (live-action)" },
  { value: "game", label: "Game" },
];

const STATUS = [
  { value: "pendente", label: "Pendente" },
  { value: "planejado", label: "Planejado" },
  { value: "assistindo", label: "Assistindo" },
  { value: "concluido", label: "Concluído" },
  { value: "pausado", label: "Pausado" },
];

const EMPTY = {
  titulo: "",
  tipo: "anime",
  status: "planejado",
  episodio_atual: "",
  episodios: "",
  ano: "",
  genero: "",
  temporada: "",
  observacoes: "",
  franquia_id: "",
  midia_pai_id: "",
};

const SEM_PAI = "__nenhum__";

export default function MidiaForm({ midia, midias = [], franquias = [], onCreateFranquia, defaults, onSaved, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [criandoFranquia, setCriandoFranquia] = useState(false);
  const [novaFranquia, setNovaFranquia] = useState("");
  const [paiAberto, setPaiAberto] = useState(false);
  const [buscaPai, setBuscaPai] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    if (midia) {
      setForm({
        titulo: midia.titulo || "",
        tipo: midia.tipo || "anime",
        status: midia.status || "planejado",
        episodio_atual: midia.episodio_atual ?? "",
        episodios: midia.episodios ?? "",
        ano: midia.ano ?? "",
        genero: midia.genero || "",
        temporada: midia.temporada || "",
        observacoes: midia.observacoes || "",
        franquia_id: midia.franquia_id || SEM_PAI,
        midia_pai_id: midia.midia_pai_id || SEM_PAI,
      });
    } else {
      setForm({ ...EMPTY, midia_pai_id: SEM_PAI, franquia_id: SEM_PAI, ...defaults });
    }
  }, [midia, defaults]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.titulo.trim()) return;

    setSaving(true);
    try {
      await onSaved({
        id: midia?.id,
        ...form,
        titulo: form.titulo.trim(),
        episodios: mostraEpisodio ? form.episodios : "",
        temporada: TIPOS_COM_TEMPORADA.includes(form.tipo) ? form.temporada : "",
        midia_pai_id: form.tipo === "game" || form.midia_pai_id === SEM_PAI ? "" : form.midia_pai_id,
        franquia_id: form.franquia_id === SEM_PAI ? "" : form.franquia_id,
      });
    } catch (error) {
      toast({ variant: "destructive", title: "Erro ao salvar", description: error.message });
    } finally {
      setSaving(false);
    }
  };

  const mostraEpisodio = !["filme", "especial", "game"].includes(form.tipo);

  const handleCriarFranquia = async () => {
    const nome = novaFranquia.trim();
    if (!nome) return;
    try {
      const criada = await onCreateFranquia(nome);
      set("franquia_id", criada.id);
      setNovaFranquia("");
      setCriandoFranquia(false);
    } catch (error) {
      toast({ variant: "destructive", title: "Erro ao criar franquia", description: error.message });
    }
  };

  const opcoesFranquias = useMemo(
    () => [...franquias].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")),
    [franquias]
  );

  const opcoesPai = useMemo(
    () =>
      midias
        .filter((m) => m.id !== midia?.id && m.midia_pai_id !== midia?.id)
        .sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR")),
    [midias, midia?.id]
  );

  // o catálogo compartilhado pode ter milhares de itens: filtra pelo texto digitado e só então
  // limita quantos de fato viram nós no DOM, em vez de montar a lista inteira no dropdown
  const opcoesPaiFiltradas = useMemo(() => {
    const termo = semAcento(buscaPai.trim().toLowerCase());
    const filtradas = termo
      ? opcoesPai.filter((m) => semAcento(m.titulo.toLowerCase()).includes(termo))
      : opcoesPai;
    return filtradas.slice(0, MAX_OPCOES_PAI_VISIVEIS);
  }, [opcoesPai, buscaPai]);

  const paiSelecionado = useMemo(
    () => (form.midia_pai_id !== SEM_PAI ? midias.find((m) => m.id === form.midia_pai_id) : null),
    [midias, form.midia_pai_id]
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="titulo">Título</Label>
        <Input id="titulo" value={form.titulo} onChange={(e) => set("titulo", e.target.value)} autoFocus required />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label>Tipo</Label>
          <Select value={form.tipo} onValueChange={(v) => set("tipo", v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {TIPOS.map((t) => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Status</Label>
          <Select value={form.status} onValueChange={(v) => set("status", v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {STATUS.map((s) => <SelectItem key={s.value} value={s.value}>{rotuloStatus(s.value, form.tipo, { [s.value]: s.label })}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {mostraEpisodio && (
          <div className="space-y-2">
            <Label htmlFor="episodio_atual">Episódio</Label>
            <Input id="episodio_atual" type="number" min="0" value={form.episodio_atual} onChange={(e) => set("episodio_atual", e.target.value)} />
          </div>
        )}
        {mostraEpisodio && (
          <div className="space-y-2">
            <Label htmlFor="episodios">Total de episódios</Label>
            <Input id="episodios" type="number" min="1" value={form.episodios} onChange={(e) => set("episodios", e.target.value)} />
          </div>
        )}
        <div className="space-y-2">
          <Label htmlFor="ano">Ano</Label>
          <Input id="ano" type="number" min="1900" value={form.ano} onChange={(e) => set("ano", e.target.value)} />
        </div>
      </div>

      {TIPOS_COM_TEMPORADA.includes(form.tipo) && (
        <div className="space-y-2">
          <Label>Temporada de lançamento</Label>
          <Select value={form.temporada || SEM_PAI} onValueChange={(v) => set("temporada", v === SEM_PAI ? "" : v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value={SEM_PAI}>Não informada</SelectItem>
              {opcoesTemporada().map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      )}

      {form.tipo !== "game" && (
        <div className="space-y-2">
          <Label>Faz parte de</Label>
          <Popover
            open={paiAberto}
            onOpenChange={(v) => {
              setPaiAberto(v);
              if (!v) setBuscaPai("");
            }}
          >
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                role="combobox"
                aria-expanded={paiAberto}
                className="w-full justify-between font-normal"
              >
                <span className="truncate">
                  {paiSelecionado ? paiSelecionado.titulo : "Nenhum (item independente)"}
                </span>
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
              <Command shouldFilter={false}>
                <CommandInput
                  placeholder="Buscar título..."
                  value={buscaPai}
                  onValueChange={setBuscaPai}
                />
                <CommandList>
                  <CommandEmpty>Nenhum item encontrado.</CommandEmpty>
                  <CommandItem
                    value={SEM_PAI}
                    onSelect={() => {
                      set("midia_pai_id", SEM_PAI);
                      setPaiAberto(false);
                    }}
                  >
                    <Check className={`mr-2 h-4 w-4 ${form.midia_pai_id === SEM_PAI ? "opacity-100" : "opacity-0"}`} />
                    Nenhum (item independente)
                  </CommandItem>
                  {opcoesPaiFiltradas.map((m) => (
                    <CommandItem
                      key={m.id}
                      value={m.id}
                      onSelect={() => {
                        set("midia_pai_id", m.id);
                        setPaiAberto(false);
                      }}
                    >
                      <Check className={`mr-2 h-4 w-4 ${form.midia_pai_id === m.id ? "opacity-100" : "opacity-0"}`} />
                      {m.titulo} ({TIPOS.find((t) => t.value === m.tipo)?.label})
                    </CommandItem>
                  ))}
                  {opcoesPaiFiltradas.length === MAX_OPCOES_PAI_VISIVEIS && (
                    <p className="px-2 py-1.5 text-xs text-muted-foreground">
                      Mostrando os primeiros {MAX_OPCOES_PAI_VISIVEIS} resultados — refine a busca para ver outros.
                    </p>
                  )}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
      )}

      <div className="space-y-2">
        <Label>Franquia / Universo</Label>
        <Select value={form.franquia_id} onValueChange={(v) => set("franquia_id", v)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value={SEM_PAI}>Nenhuma</SelectItem>
            {opcoesFranquias.map((f) => (
              <SelectItem key={f.id} value={f.id}>{f.nome}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {criandoFranquia ? (
          <div className="flex gap-2">
            <Input
              autoFocus
              placeholder="Nome da franquia"
              value={novaFranquia}
              onChange={(e) => setNovaFranquia(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleCriarFranquia();
                }
              }}
            />
            <Button type="button" onClick={handleCriarFranquia}>Criar</Button>
            <Button type="button" variant="ghost" onClick={() => { setCriandoFranquia(false); setNovaFranquia(""); }}>Cancelar</Button>
          </div>
        ) : (
          <Button type="button" variant="ghost" size="sm" onClick={() => setCriandoFranquia(true)}>
            + Nova franquia
          </Button>
        )}
      </div>

      <div className="space-y-2">
        <Label>Gênero</Label>
        <GeneroSelect
          value={generoParaLista(form.genero)}
          onChange={(lista) => set("genero", listaParaGenero(lista))}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="observacoes">Observações</Label>
        <Textarea id="observacoes" value={form.observacoes} onChange={(e) => set("observacoes", e.target.value)} rows={3} />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel}>Cancelar</Button>
        <Button type="submit" disabled={saving}>{saving ? "Salvando..." : "Salvar"}</Button>
      </div>
    </form>
  );
}
