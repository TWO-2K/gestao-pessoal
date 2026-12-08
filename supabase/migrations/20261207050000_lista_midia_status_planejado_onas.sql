-- Regra: quando a franquia-raiz da entrada nova já está concluída por um usuário, a entrada nova
-- entra como "planejado" pra ele, não "pendente". Aplica aos ONAs de Winter 2026 recém-vinculados.
insert into public.lista_midia_status (midia_id, user_id, status, updated_at)
select c.id, u.id, 'planejado', now()
from public.lista_midias_catalogo c
cross join public.usuarios u
where c.titulo in ('GANSO! BanG Dream Chan', 'Black Jack Yanen', 'Steel Ball Run: JoJo no Kimyou na Bouken')
  and u.nome in ('Kevin Kley', 'Keize Leal')
on conflict (midia_id, user_id) do update set status = 'planejado', updated_at = now();
