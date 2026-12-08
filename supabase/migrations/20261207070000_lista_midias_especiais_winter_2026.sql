-- Leva de especiais da temporada Winter 2026 (Inverno 2026) para o catálogo compartilhado.
insert into public.lista_midias_catalogo (titulo, tipo, ano, temporada, episodios, midia_pai_id) values
('Isekai de Cheat Skill wo Te ni Shita Ore wa, Genjitsu Sekai wo mo Musou Suru: Level Up wa Jinsei wo Kaeta (TV Special)', 'especial', 2026, '2026-1', 1, (select id from public.lista_midias_catalogo where titulo = 'Isekai de Cheat Skill wo Te ni Shita Ore wa, Genjitsu Sekai wo mo Musou Suru: Level Up wa Jinsei wo Kaeta')),
('Watashi ga Koibito ni Nareru Wake Nai jan, Muri Muri! (※Muri ja Nakatta!?) (TV Special)', 'especial', 2026, '2026-1', 5, (select id from public.lista_midias_catalogo where titulo = 'Watashi ga Koibito ni Nareru Wake Nai jan, Muri Muri! (※Muri ja Nakatta!?)')),
('Evangelion: Housou 30-shuunen Kinen Tokubetsu Kougyou', 'especial', 2026, '2026-1', 1, (select id from public.lista_midias_catalogo where titulo = 'Neon Genesis Evangelion')),
('Tensui no Sakuna-hime: Kokorowa Inasaku Nisshi', 'especial', 2026, '2026-1', 2, (select id from public.lista_midias_catalogo where titulo = 'Tensui no Sakuna-hime')),
('Princess Principal: Crown Handler 4 - Fabulous Platypus', 'especial', 2026, '2026-1', 1, (select id from public.lista_midias_catalogo where titulo = 'Princess Principal')),
('Fate/Grand Order: Fujimaru Ritsuka wa Wakaranai Season 3 Specials', 'especial', 2026, '2026-1', 2, (select id from public.lista_midias_catalogo where titulo = 'Fate Stay Night')),
('Koupen-chan: Shinshun Special Kanzenban', 'especial', 2026, '2026-1', null, (select id from public.lista_midias_catalogo where titulo = 'Koupen-chan'));

-- Regra: pai/raiz ja concluido por algum usuario -> entrada nova entra como "planejado" pra ele.
-- Neon Genesis Evangelion e Fate Stay Night concluidos por Kevin Kley.
insert into public.lista_midia_status (midia_id, user_id, status, updated_at)
select c.id, u.id, 'planejado', now()
from public.lista_midias_catalogo c
cross join public.usuarios u
where c.titulo in ('Evangelion: Housou 30-shuunen Kinen Tokubetsu Kougyou', 'Fate/Grand Order: Fujimaru Ritsuka wa Wakaranai Season 3 Specials')
  and u.nome = 'Kevin Kley'
on conflict (midia_id, user_id) do update set status = 'planejado', updated_at = now();
