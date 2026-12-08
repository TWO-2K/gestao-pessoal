-- Leva de filmes da temporada Winter 2026 (Inverno 2026) para o catálogo compartilhado.
insert into public.lista_midias_catalogo (titulo, tipo, ano, temporada, midia_pai_id) values
('Tensei shitara Slime Datta Ken Movie 2: Soukai no Namida-hen', 'filme', 2026, '2026-1', (select id from public.lista_midias_catalogo where titulo = 'Tensei Shitara Slime Datta Ken')),
('Boku no Kokoro no Yabai Yatsu Movie', 'filme', 2026, '2026-1', (select id from public.lista_midias_catalogo where titulo = 'Boku no Kokoro no Yabai Yatsu')),
('Ansatsu Kyoushitsu Movie: Minna no Jikan', 'filme', 2026, '2026-1', (select id from public.lista_midias_catalogo where titulo = 'Ansatsu Kyoushitsu')),
('Kidou Senshi Gundam: Senkou no Hathaway - Circe no Majo', 'filme', 2026, '2026-1', (select id from public.lista_midias_catalogo where titulo = 'Gundam')),
('All You Need Is Kill', 'filme', 2026, '2026-1', null),
('Gintama Movie 3: Yoshiwara Daienjou', 'filme', 2026, '2026-1', (select id from public.lista_midias_catalogo where titulo = 'Gintama')),
('Hanarokushou ga Akeru Hi ni', 'filme', 2026, '2026-1', null),
('Paris ni Saku Etoile', 'filme', 2026, '2026-1', null),
('Ginga Tokkyuu Milky☆Subway Movie: Kakueki Teisha Gekijou Yuki', 'filme', 2026, '2026-1', (select id from public.lista_midias_catalogo where titulo = 'Ginga Tokkyuu Milky☆Subway')),
('Kusunoki no Bannin', 'filme', 2026, '2026-1', null),
('Meikyuu no Shiori', 'filme', 2026, '2026-1', null),
('Entotsu Machi no Poupelle: Yakusoku no Tokei-dai', 'filme', 2026, '2026-1', (select id from public.lista_midias_catalogo where titulo = 'Entotsu Machi no Poupelle')),
('Gwang-jang', 'filme', 2026, '2026-1', null),
('Himitsu no AiPri Movie: Mankai Buzzlume Live!', 'filme', 2026, '2026-1', (select id from public.lista_midias_catalogo where titulo = 'Himitsu no AiPri')),
('Oshirimae Man: Fukkatsu no Oshirimae Teikoku', 'filme', 2026, '2026-1', null),
('Moshi, Korekara Umareru no Nara', 'filme', 2026, '2026-1', null),
('Han Ye Dengzhu', 'filme', 2026, '2026-1', null);

-- Regra: pai/raiz ja concluido por algum usuario -> entrada nova entra como "planejado" pra ele.
-- Gintama concluido por Kevin Kley; Tensei Shitara Slime Datta Ken concluido por Kevin Kley e Keize Leal.
insert into public.lista_midia_status (midia_id, user_id, status, updated_at)
select c.id, u.id, 'planejado', now()
from public.lista_midias_catalogo c
cross join public.usuarios u
where (c.titulo = 'Gintama Movie 3: Yoshiwara Daienjou' and u.nome = 'Kevin Kley')
   or (c.titulo = 'Tensei shitara Slime Datta Ken Movie 2: Soukai no Namida-hen' and u.nome in ('Kevin Kley', 'Keize Leal'))
on conflict (midia_id, user_id) do update set status = 'planejado', updated_at = now();
