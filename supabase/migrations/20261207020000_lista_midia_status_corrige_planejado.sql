-- Correção: quem já concluiu Oshi no Ko / Enen no Shouboutai é Kevin e Keize, não Lanna (ela ainda não concluiu).
delete from public.lista_midia_status s
using public.lista_midias_catalogo c, public.usuarios u
where s.midia_id = c.id
  and s.user_id = u.id
  and c.titulo in ('Enen no Shouboutai: San no Shou Part 2', '[Oshi no Ko] 3rd Season')
  and u.nome = 'Lanna Maia';

insert into public.lista_midia_status (midia_id, user_id, status, updated_at)
select c.id, u.id, 'planejado', now()
from public.lista_midias_catalogo c
cross join public.usuarios u
where c.titulo in ('Enen no Shouboutai: San no Shou Part 2', '[Oshi no Ko] 3rd Season')
  and u.nome in ('Kevin Kley', 'Keize Leal')
on conflict (midia_id, user_id) do update set status = 'planejado', updated_at = now();
