-- Ajuste: regra de "planejado" tambem vale pra quem esta "assistindo" a raiz, nao so "concluido".
-- Kevin Kley esta assistindo One piece; Lanna Maia esta assistindo Sword Art Online.
insert into public.lista_midia_status (midia_id, user_id, status, updated_at)
select c.id, u.id, 'planejado', now()
from public.lista_midias_catalogo c
cross join public.usuarios u
where (c.titulo = 'One Piece: Heroines' and u.nome = 'Kevin Kley')
   or (c.titulo = 'Sword Art Online: Unanswered//butterfly' and u.nome = 'Lanna Maia')
on conflict (midia_id, user_id) do update set status = 'planejado', updated_at = now();
