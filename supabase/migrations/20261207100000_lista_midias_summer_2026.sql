-- Leva de animes da temporada Summer 2026 (2026-3) para o catálogo compartilhado.
-- Duplicatas já existentes no catálogo (não reinseridas): "Bleach: Sennen Kessen-hen - Kashin-tan",
-- "Hanazakari no Kimitachi e 2nd Season".

insert into public.lista_midias_catalogo (titulo, tipo, ano, temporada, episodios, midia_pai_id) values
('Mushoku Tensei III: Isekai Ittara Honki Dasu', 'anime', 2026, '2026-3', 14, (select id from public.lista_midias_catalogo where titulo = 'Mushoku Tensei: Isekai Ittara Honki Dasu')),
('Super no Ura de Yani Suu Futari', 'anime', 2026, '2026-3', 12, null),
('Youjo Senki II', 'anime', 2026, '2026-3', 12, (select id from public.lista_midias_catalogo where titulo = 'Youjo Senki')),
('Yani Neko', 'anime', 2026, '2026-3', 12, null),
('Seihantai na Kimi to Boku 2nd Season', 'anime', 2026, '2026-3', 13, (select id from public.lista_midias_catalogo where titulo = 'Seihantai na Kimi to Boku')),
('Otome Game Sekai wa Mob ni Kibishii Sekai desu 2', 'anime', 2026, '2026-3', 12, (select id from public.lista_midias_catalogo where titulo = 'Otome Game Sekai wa Mob ni Kibishii Sekai desu')),
('Grand Blue Season 3', 'anime', 2026, '2026-3', 12, (select id from public.lista_midias_catalogo where titulo = 'Grand Blue')),
('Toumei na Yoru ni Kakeru Kimi to, Me ni Mienai Koi wo Shita.', 'anime', 2026, '2026-3', 12, null),
('Futsutsuka na Akujo dewa Gozaimasu ga: Suuguu Chouso Torikae Den', 'anime', 2026, '2026-3', 11, null),
('Black Torch', 'anime', 2026, '2026-3', 12, null),
('Tsuihou sareta Tensei Juukishi wa Game Chishiki de Musou suru', 'anime', 2026, '2026-3', 26, null),
('Clevatess II: Majuu no Ou to Itsuwari no Yuusha Denshou', 'anime', 2026, '2026-3', 13, (select id from public.lista_midias_catalogo where titulo = 'Clevatess: Majuu no Ou to Akago to Shikabane no Yuusha')),
('Nijusseiki Denki Mokuroku: Eureka Evrika', 'anime', 2026, '2026-3', 13, null),
('Gaikotsu Kishi-sama, Tadaima Isekai e Odekakechuu II', 'anime', 2026, '2026-3', 12, (select id from public.lista_midias_catalogo where titulo = 'Gaikotsu Kishi-sama, Tadaima Isekai e Odekakechuu')),
('Koukaku Kidoutai (TV)', 'anime', 2026, '2026-3', 10, (select id from public.lista_midias_catalogo where titulo = 'Ghost in The Shell')),
('Tenmaku no Jaadugar', 'anime', 2026, '2026-3', 12, null),
('Kimi ga Shinu made Koi wo Shitai', 'anime', 2026, '2026-3', 13, null),
('Katainaka no Ossan, Kensei ni Naru II', 'anime', 2026, '2026-3', 12, (select id from public.lista_midias_catalogo where titulo = 'Katainaka no Ossan, Kensei ni Naru')),
('Kimi no Koto ga Daidaidaidaidaisuki na 100-nin no Kanojo 3rd Season', 'anime', 2026, '2026-3', 12, (select id from public.lista_midias_catalogo where titulo = 'The 100 Girlfriends Who Really, Really, Really, Really, Really Love You')),
('Rakudai Kenja no Gakuin Musou: Nidome no Tensei, S-Rank Cheat Majutsushi Boukenroku', 'anime', 2026, '2026-3', 12, null),
('Otome Kaijuu Caraméliser', 'anime', 2026, '2026-3', 12, null),
('Tenkou-saki no Seiso Karen na Bishoujo ga, Mukashi Danshi to Omotte Issho ni Asonda Osananajimi Datta Ken', 'anime', 2026, '2026-3', 12, null),
('Saijo no Osewa: Takane no Hanadarake na Meimonkou de, Gakuin Ichi no Ojousama (Seikatsu Nouryoku Kaimu) wo Kagenagara Osewa suru Koto ni Narimashita', 'anime', 2026, '2026-3', 12, null),
('Hell Mode: Yarikomizuki no Gamer wa Hai Settei no Isekai de Musou suru 2nd Season', 'anime', 2026, '2026-3', 13, (select id from public.lista_midias_catalogo where titulo = 'Hell Mode: Yarikomizuki no Gamer wa Hai Settei no Isekai de Musou suru')),
('Koko wa Ore ni Makasete Saki ni Ike to Itte kara 10-nen ga Tattara Densetsu ni Natteita.', 'anime', 2026, '2026-3', 12, null),
('Lv999 no Murabito', 'anime', 2026, '2026-3', 12, null),
('Dogulwang', 'anime', 2026, '2026-3', 12, null),
('Sayonara Lara', 'anime', 2026, '2026-3', 12, null),
('Ryoumin 0-nin Start no Henkyou Ryoushu-sama', 'anime', 2026, '2026-3', 12, null),
('Nige Jouzu no Wakagimi 2nd Season', 'anime', 2026, '2026-3', 12, (select id from public.lista_midias_catalogo where titulo = 'Nige Jouzu no Wakagimi')),
('Tai-Ari deshita. Ojousama wa Kakutou Game nante Shinai', 'anime', 2026, '2026-3', 12, null),
('Buchigire Reijou wa Houfuku wo Chikaimashita. Madousho no Chikara de Sokoku wo Tatakitsubushimasu', 'anime', 2026, '2026-3', 12, null),
('Neko to Ryuu', 'anime', 2026, '2026-3', 12, null),
('Hanaori-san wa Tensei shitemo Kenka ga Shitai', 'anime', 2026, '2026-3', 12, null),
('Oni no Hanayome', 'anime', 2026, '2026-3', 12, null),
('Sekai Saikyou no Kouei: Meikyuukoku no Shinjin Tansakusha', 'anime', 2026, '2026-3', 12, null),
('Saikyou Degarashi Ouji no Anyaku Teii Arasoi', 'anime', 2026, '2026-3', 12, null),
('Heroine? Seijo? Iie, All Works Maid desu (Hokori)!', 'anime', 2026, '2026-3', 12, null),
('Mujikaku Seijo wa Kyou mo Muishiki ni Chikara wo Tare Nagasu', 'anime', 2026, '2026-3', 12, null),
('World Is Dancing', 'anime', 2026, '2026-3', 13, null),
('Tefuda ga Oome no Victoria', 'anime', 2026, '2026-3', 9, null),
('Reiwa no Dara-san', 'anime', 2026, '2026-3', 13, null),
('"Kimi wo Aisuru Ki wa Nai" to Itta Jiki Koushaku-sama ga Nazeka Dekiai shitekimasu', 'anime', 2026, '2026-3', 12, null),
('Suterare Seijo no Isekai Gohan Tabi: Kakure Skill de Camping Car wo Shoukan shimashita', 'anime', 2026, '2026-3', 12, null),
('Kore Kaite Shine', 'anime', 2026, '2026-3', 12, null),
('Uchi no Otouto-domo ga Sumimasen', 'anime', 2026, '2026-3', 24, null),
('Tetsunabe no Jan!', 'anime', 2026, '2026-3', 12, null),
('Ibitte Konai Gibo to Gishi', 'anime', 2026, '2026-3', 12, null),
('Sora wa Akai Kawa no Hotori', 'anime', 2026, '2026-3', 24, null),
('Grow Up Show: Himawari no Circus-dan', 'anime', 2026, '2026-3', 13, null),
('Mahou Shoujo Lyrical Nanoha EXCEEDS: Gun Blaze Vengeance', 'anime', 2026, '2026-3', 12, null),
('Kabushikigaisha Magi-Lumière 2nd Season', 'anime', 2026, '2026-3', 12, (select id from public.lista_midias_catalogo where titulo = 'Kabushikigaisha Magi-Lumière')),
('BanG Dream! Yume∞Mita', 'anime', 2026, '2026-3', 13, (select id from public.lista_midias_catalogo where titulo = 'Bang Dream!')),
('Bungou Stray Dogs Wan! 2', 'anime', 2026, '2026-3', 12, (select id from public.lista_midias_catalogo where titulo = 'Bungo Stray Dogs')),
('Let''s Go Kaiki-gumi', 'anime', 2026, '2026-3', 12, null),
('Iwamoto-senpai no Suisen', 'anime', 2026, '2026-3', 12, null),
('Perfect Addiction', 'anime', 2026, '2026-3', 12, null),
('Azur Lane: Bisoku Zenshin! Ni!!', 'anime', 2026, '2026-3', 12, (select id from public.lista_midias_catalogo where titulo = 'Azur Lane')),
('Migawari Reijou wo Sukutta no wa Reikoku Mujihi na Koori no Ouji no Ai deshita', 'anime', 2026, '2026-3', 12, null),
('Mebius Dust', 'anime', 2026, '2026-3', 12, null),
('Thunder 3', 'anime', 2026, '2026-3', 12, null),
('Honoo no Toukyuujo: Dodge Danko', 'anime', 2026, '2026-3', 12, null),
('Yoroi Shin Den Samurai Troopers Part 2', 'anime', 2026, '2026-3', 12, null),
('Ushiro no Shoumen Kamui-san Mini Anime Gekijou', 'anime', 2026, '2026-3', 12, null),
('Yami Shibai 17', 'anime', 2026, '2026-3', 13, (select id from public.lista_midias_catalogo where titulo = 'Yami Shibai')),
('Hokuto no Ken: Kenougun Zako-tachi no Banka Part 2', 'anime', 2026, '2026-3', 12, (select id from public.lista_midias_catalogo where titulo = 'Hokuto no Ken')),
('Pan no Akachan (TV)', 'anime', 2026, '2026-3', null, null),
('Chikyuu Daisuki! Kikkun', 'anime', 2026, '2026-3', null, null);

-- Regra: pai/raiz ja concluido por algum usuario -> entrada nova entra como "planejado" pra ele.
-- Bang Dream!, Youjo Senki e Mushoku Tensei: Isekai Ittara Honki Dasu concluidos por Kevin Kley e Keize Leal.
insert into public.lista_midia_status (midia_id, user_id, status, updated_at)
select c.id, u.id, 'planejado', now()
from public.lista_midias_catalogo c
cross join public.usuarios u
where c.titulo in (
    'BanG Dream! Yume∞Mita',
    'Youjo Senki II',
    'Mushoku Tensei III: Isekai Ittara Honki Dasu'
  )
  and u.nome in ('Kevin Kley', 'Keize Leal')
on conflict (midia_id, user_id) do update set status = 'planejado', updated_at = now();
