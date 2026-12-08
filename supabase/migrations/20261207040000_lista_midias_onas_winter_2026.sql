-- Leva de ONAs da temporada Winter 2026 (Inverno 2026) para o catálogo compartilhado.
-- "Yu-Gi-Oh! Card Game: The Chronicles" já existia (2025-2, já vinculado ao Yu-Gi-Oh) e é uma série contínua, não uma nova leva; não duplica.
-- "GANSO! BanG Dream Chan" já existia (2025-4) sem vínculo; só corrige o vínculo à franquia BanG Dream.
update public.lista_midias_catalogo
set midia_pai_id = (select id from public.lista_midias_catalogo where titulo = 'Bang Dream!')
where titulo = 'GANSO! BanG Dream Chan';

insert into public.lista_midias_catalogo (titulo, tipo, ano, temporada, episodios, midia_pai_id) values
('Steel Ball Run: JoJo no Kimyou na Bouken', 'ona', 2026, '2026-1', null, (select id from public.lista_midias_catalogo where titulo = 'JoJo no Kimyou na Bouken')),
('Beastars Final Season Part 2', 'ona', 2026, '2026-1', 12, (select id from public.lista_midias_catalogo where titulo = 'Beastars')),
('Terror Man', 'ona', 2026, '2026-1', 8, null),
('Yani Neko Mini Anime', 'ona', 2026, '2026-1', 22, null),
('Mofusand', 'ona', 2026, '2026-1', null, null),
('PetitCure: Precure Fairies Season 3', 'ona', 2026, '2026-1', 27, (select id from public.lista_midias_catalogo where titulo = 'Precure')),
('Noto Hantou Fukkou Ouen Kikaku', 'ona', 2026, '2026-1', 2, null),
('Guonian Zhe Lianmeng: Xinchun Saima', 'ona', 2026, '2026-1', 1, null),
('Xiuxian Zhe Dazhan Chaonengli', 'ona', 2026, '2026-1', 40, null),
('Tang Zhi Zhi Yi', 'ona', 2026, '2026-1', 26, null),
('Black Jack Yanen', 'ona', 2026, '2026-1', 12, (select id from public.lista_midias_catalogo where titulo = 'Black Jack (TV)')),
('Himitsukessha Taka no Tsume XX', 'ona', 2026, '2026-1', 12, null),
('Shibuya♡Hachi Part 4: Hachi to Shibuya wo Arukou!', 'ona', 2026, '2026-1', 1, (select id from public.lista_midias_catalogo where titulo = 'SHIBUYA♡HACHI')),
('Gluttomy', 'ona', 2026, '2026-1', 1, null),
('High Card Picture Drama: Bonus Hand', 'ona', 2026, '2026-1', 12, (select id from public.lista_midias_catalogo where titulo = 'High Card')),
('Pro, Pro, Pro!!', 'ona', 2026, '2026-1', null, null),
('Puri Toro!', 'ona', 2026, '2026-1', 1, null),
('Akemashite Omedetou Gozaimasu!', 'ona', 2026, '2026-1', 1, null);
