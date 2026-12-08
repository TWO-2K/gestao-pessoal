-- Leva de ONAs, filmes e especiais da temporada Summer 2026 (2026-3) para o catálogo compartilhado.
-- Duplicatas já existentes no catálogo (não reinseridas): "Steel Ball Run: JoJo no Kimyou na Bouken",
-- "Yu-Gi-Oh! Card Game: The Chronicles".

insert into public.lista_midias_catalogo (titulo, tipo, ano, temporada, episodios, midia_pai_id) values
-- ONAs
('Boku no Hero Academia: I Am a Hero Too', 'ona', 2026, '2026-3', 1, (select id from public.lista_midias_catalogo where titulo = 'Boku no Hero Academia')),
('Kaijuu 8-gou: Narumi no Heijitsu', 'ona', 2026, '2026-3', 4, (select id from public.lista_midias_catalogo where titulo = 'Kaiju No. 8')),
('The Ribbon Hero', 'ona', 2026, '2026-3', 1, null),
('Star Wars: Visions - Kyuuninme no Jedi', 'ona', 2026, '2026-3', 8, null),
('Umayuru: Full Gate!', 'ona', 2026, '2026-3', 26, null),
('One Room Jogyo-nim', 'ona', 2026, '2026-3', 7, null),
('Cyborg 009: Nemesis', 'ona', 2026, '2026-3', 3, null),
('Nano List', 'ona', 2026, '2026-3', 12, null),
('Tengu Tousen', 'ona', 2026, '2026-3', null, null),
('Tekken! Yurutto Cartoon', 'ona', 2026, '2026-3', null, null),
('Minikke: Chokotto Douwashuu', 'ona', 2026, '2026-3', 10, null),
('Angry Rabbit', 'ona', 2026, '2026-3', 1, null),
('Inko Colors Mini', 'ona', 2026, '2026-3', 7, null),
('Machi mo, Hito mo, Suki ga Ugokasu.', 'ona', 2026, '2026-3', 1, null),
('Matsuken Anime: Kore Seibaishite mo Ii desu ka?', 'ona', 2026, '2026-3', null, null),
('Kakujuu Anime: Chou Mukashibanashi', 'ona', 2026, '2026-3', null, null),
('Owattanuki', 'ona', 2026, '2026-3', null, null),
('Yuudachi tte Nagai to 2-jikan toka Rashii', 'ona', 2026, '2026-3', 1, null),
('Trouble ka 2099', 'ona', 2026, '2026-3', null, null),
-- Filmes
('Mahou Shoujo Madoka☆Magica Movie 4: Walpurgis no Kaiten', 'filme', 2026, '2026-3', null, (select id from public.lista_midias_catalogo where titulo = 'Mahou Shoujo Madoka Magica')),
('Sekiro: No Defeat', 'filme', 2026, '2026-3', null, null),
('Shibou Yuugi de Meshi wo Kuu. 44: Cloudy Beach', 'filme', 2026, '2026-3', null, (select id from public.lista_midias_catalogo where titulo = 'Shibou Yuugi de Meshi wo Kuu.')),
('Cherry and Virgin', 'filme', 2026, '2026-3', null, null),
('Sword Art Online: Unanswered//butterfly', 'filme', 2026, '2026-3', null, (select id from public.lista_midias_catalogo where titulo = 'Sword Art Online')),
('Kimi to Hanabi to Yakusoku to', 'filme', 2026, '2026-3', null, null),
('Saishuu Gakushou Hibike! Euphonium: Kouhen', 'filme', 2026, '2026-3', null, (select id from public.lista_midias_catalogo where titulo = 'Hibike! Euphonium')),
('Wareware wa Uchuujin', 'filme', 2026, '2026-3', null, null),
('Chiikawa Movie: Ningyo no Shima no Himitsu', 'filme', 2026, '2026-3', null, (select id from public.lista_midias_catalogo where titulo = 'Chiikawa')),
('Mob Psycho 100: 10-shuunen Kinen Tokubetsu Eizou', 'filme', 2026, '2026-3', null, (select id from public.lista_midias_catalogo where titulo = 'Mob Psycho 100')),
('Agami', 'filme', 2026, '2026-3', null, null),
('Shiranuhi', 'filme', 2026, '2026-3', null, null),
('Meitantei Precure! Movie: Fushigi na Niwa to 2-ri no Himitsu', 'filme', 2026, '2026-3', null, (select id from public.lista_midias_catalogo where titulo = 'Meitantei Precure!')),
('Majo no Tani no Yoru', 'filme', 2026, '2026-3', null, null),
('Crayon Shin-chan Movie 34: Kikikaikai! Ora no Youkai Bake-shon', 'filme', 2026, '2026-3', null, (select id from public.lista_midias_catalogo where titulo = 'Crayon Shin-chan')),
('Baxian!', 'filme', 2026, '2026-3', null, null),
('Rusuban (2026)', 'filme', 2026, '2026-3', null, null),
('Da Tang Yao Tan', 'filme', 2026, '2026-3', null, null),
('Qu Ni de Dao', 'filme', 2026, '2026-3', null, null),
('PetitCure: Gekijou Manner Movie', 'filme', 2026, '2026-3', null, (select id from public.lista_midias_catalogo where titulo = 'Precure')),
('20001-nen Chikyuu no Tabi', 'filme', 2026, '2026-3', null, null),
('Salangui Hachyuping: Golaeboseogui Jeonseol', 'filme', 2026, '2026-3', null, null),
('Sanguo Di Yi Bu: Zheng Luoyang', 'filme', 2026, '2026-3', null, null),
('Wukong Da Sheng', 'filme', 2026, '2026-3', null, null),
-- Especiais
('One Piece: Heroines', 'especial', 2026, '2026-3', null, (select id from public.lista_midias_catalogo where titulo = 'One piece')),
('Meitantei Conan: 30-gou Satsujin Jiken', 'especial', 2026, '2026-3', null, (select id from public.lista_midias_catalogo where titulo = 'Detective Conan')),
('Fate/Grand Order: Hoshimi no Kairou', 'especial', 2026, '2026-3', null, (select id from public.lista_midias_catalogo where titulo = 'Fate Stay Night'));

-- Regra: pai/raiz ja concluido por algum usuario -> entrada nova entra como "planejado" pra ele.
-- Fate Stay Night concluido por Kevin Kley; Mob Psycho 100 concluido por Kevin Kley, Lanna Maia e Keize Leal;
-- One piece concluido por Keize Leal; Sword Art Online e Kaiju No. 8 concluidos por Kevin Kley e Keize Leal.
insert into public.lista_midia_status (midia_id, user_id, status, updated_at)
select c.id, u.id, 'planejado', now()
from public.lista_midias_catalogo c
cross join public.usuarios u
where (c.titulo = 'Fate/Grand Order: Hoshimi no Kairou' and u.nome = 'Kevin Kley')
   or (c.titulo = 'Mob Psycho 100: 10-shuunen Kinen Tokubetsu Eizou' and u.nome in ('Kevin Kley', 'Lanna Maia', 'Keize Leal'))
   or (c.titulo = 'One Piece: Heroines' and u.nome = 'Keize Leal')
   or (c.titulo = 'Sword Art Online: Unanswered//butterfly' and u.nome in ('Kevin Kley', 'Keize Leal'))
   or (c.titulo = 'Kaijuu 8-gou: Narumi no Heijitsu' and u.nome in ('Kevin Kley', 'Keize Leal'))
on conflict (midia_id, user_id) do update set status = 'planejado', updated_at = now();
