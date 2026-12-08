-- "Fate/strange Fake" (Winter 2026) é continuação de "Fate/Strange Fake: Whispers of Dawn", que já estava
-- vinculado a "Fate Stay Night". Faltou vincular ao inserir; e Kevin, que já concluiu Fate Stay Night, entra como planejado.
update public.lista_midias_catalogo
set midia_pai_id = (select id from public.lista_midias_catalogo where titulo = 'Fate Stay Night')
where titulo = 'Fate/strange Fake';

insert into public.lista_midia_status (midia_id, user_id, status, updated_at)
select c.id, u.id, 'planejado', now()
from public.lista_midias_catalogo c
cross join public.usuarios u
where c.titulo = 'Fate/strange Fake'
  and u.nome = 'Kevin Kley'
on conflict (midia_id, user_id) do update set status = 'planejado', updated_at = now();
