-- As sequências recém-adicionadas de animes que Lanna e Kevin já concluíram (Oshi no Ko, Enen no Shouboutai)
-- entram como "planejado" pra eles, já que a continuação é esperada e não um item novo qualquer.
insert into public.lista_midia_status (midia_id, user_id, status, updated_at)
select c.id, u.id, 'planejado', now()
from public.lista_midias_catalogo c
cross join public.usuarios u
where c.titulo in ('Enen no Shouboutai: San no Shou Part 2', '[Oshi no Ko] 3rd Season')
  and u.nome in ('Lanna Maia', 'Kevin Kley')
on conflict (midia_id, user_id) do update set status = 'planejado', updated_at = now();
