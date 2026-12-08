-- Leva extra de ONAs, filmes e especiais de 2026 (sem temporada de TV especifica informada,
-- tratados como Fall 2026 / 2026-4) para o catalogo compartilhado.
-- Duplicatas ja existentes no catalogo (nao reinseridas): "Steel Ball Run: JoJo no Kimyou na Bouken",
-- "Cyberpunk: Edgerunners 2", "Yamato yo, Towa ni: Rebel 3199" (OVA unica da leva, ja existia -> nenhuma OVA nova).
-- "Maomao no Hitorigoto 3rd Season" tambem nao foi inserido: e titulo alternativo do mesmo anime de
-- "Kusuriya no Hitorigoto 3rd Season", ja cadastrado na migration de Fall 2026.

insert into public.lista_midias_catalogo (titulo, tipo, ano, temporada, episodios, midia_pai_id) values
-- ONAs
('Fool Night', 'ona', 2026, '2026-4', 12, null),
('Demons'' Crest', 'ona', 2026, '2026-4', null, null),
('Disney Twisted-Wonderland The Animation: Episode of Savanaclaw', 'ona', 2026, '2026-4', 8, (select id from public.lista_midias_catalogo where titulo = 'Disney Twisted-Wonderland The Animation: Episode of Heartslabyul')),
('Duel Masters LOST: Danzai no Shounen', 'ona', 2026, '2026-4', 4, (select id from public.lista_midias_catalogo where titulo = 'Duel Masters')),
('Onimomomomo 2nd Season', 'ona', 2026, '2026-4', null, (select id from public.lista_midias_catalogo where titulo = 'Onimomomomo')),
('Hotaru no Yomeiri: Choitashi', 'ona', 2026, '2026-4', null, (select id from public.lista_midias_catalogo where titulo = 'Hotaru no Yomeiri')),
('PetitCure: Precure Fairies Season 4', 'ona', 2026, '2026-4', null, (select id from public.lista_midias_catalogo where titulo = 'Precure')),
('Kyouran Reijou Nia Liston: Byoujaku Reijou ni Tensei shita Kamigoroshi no Bujin no Karei Naru Musouroku Mini Anime', 'ona', 2026, '2026-4', null, (select id from public.lista_midias_catalogo where titulo = 'Kyouran Reijou Nia Liston: Byoujaku Reijou ni Tensei shita Kamigoroshi no Bujin no Karei Naru Musouroku')),
('Hello! Pikmin', 'ona', 2026, '2026-4', null, null),
('Ninja Skooler Pilot Film', 'ona', 2026, '2026-4', 1, null),
('Orochi: Seventh Echoes Pilot Film', 'ona', 2026, '2026-4', 1, null),
('Beach Therapy', 'ona', 2026, '2026-4', 1, null),
('Chocotto Yabacity', 'ona', 2026, '2026-4', null, null),
('Warning', 'ona', 2026, '2026-4', 1, null),
('Yankee Hamster!', 'ona', 2026, '2026-4', null, null),
('Oyatsushiba', 'ona', 2026, '2026-4', 20, null),
('Wondering Mate', 'ona', 2026, '2026-4', null, null),
('Oshaberi Jewelry to Kaitou no Mure', 'ona', 2026, '2026-4', 1, null),
('Mahora', 'ona', 2026, '2026-4', 1, null),
('Shinkalion Trads', 'ona', 2026, '2026-4', null, null),
-- Filmes
('Made in Abyss: Mezameru Shinpi', 'filme', 2026, '2026-4', null, (select id from public.lista_midias_catalogo where titulo = 'Made in Abyss')),
('Kusuriya no Hitorigoto Movie: Bouhi no Hihou', 'filme', 2026, '2026-4', null, (select id from public.lista_midias_catalogo where titulo = 'Kusuriya no Hitorigoto')),
('Seishun Buta Yarou wa Dear Friend no Yume wo Minai', 'filme', 2026, '2026-4', null, (select id from public.lista_midias_catalogo where titulo = 'Seishun Buta Yarou wa Bunny Girl Senpai no Yume wo Minai')),
('Mahoutsukai no Yoru', 'filme', 2026, '2026-4', null, null),
('Grotesqqque', 'filme', 2026, '2026-4', null, null),
('Girls & Panzer: Saishuushou Part 5', 'filme', 2026, '2026-4', null, (select id from public.lista_midias_catalogo where titulo = 'Girls Und Panzer')),
('Doko yori mo Tooi Basho ni Iru Kimi e', 'filme', 2026, '2026-4', null, null),
('Takopii no Genzai: Arigatou, Mata Ashita', 'filme', 2026, '2026-4', null, (select id from public.lista_midias_catalogo where titulo = 'Takopii no Genzai')),
('Rakuen Tsuihou: Kokoro no Resonance', 'filme', 2026, '2026-4', null, null),
('Ghost: Yoru no Hate', 'filme', 2026, '2026-4', null, null),
('Soukou Kihei Votoms: Haiiro no Hexe', 'filme', 2026, '2026-4', null, null),
('BanG Dream! Ave Mujica: Prima Aurora', 'filme', 2026, '2026-4', null, (select id from public.lista_midias_catalogo where titulo = 'Bang Dream!')),
('Maebashi Witches: Majo Minarai no Emoemories', 'filme', 2026, '2026-4', null, (select id from public.lista_midias_catalogo where titulo = 'Maebashi Witches')),
('Ninifuni no Niwa', 'filme', 2026, '2026-4', null, null),
('Jeonjaolagsuhodae', 'filme', 2026, '2026-4', null, null),
('Ave Mujica Manner Kouza Gekijou', 'filme', 2026, '2026-4', null, (select id from public.lista_midias_catalogo where titulo = 'Bang Dream!')),
-- Especiais
('Watashi no Shiawase na Kekkon Special', 'especial', 2026, '2026-4', 3, (select id from public.lista_midias_catalogo where titulo = 'Watashi no Shiawase na Kekkon')),
('Monogatari Series: Off & Monster Season - Wazamonogatari: Karen Ogre', 'especial', 2026, '2026-4', 1, (select id from public.lista_midias_catalogo where titulo = 'Monogatari Series: Off & Monster Season')),
('Chitose-kun wa Ramune Bin no Naka Recap', 'especial', 2026, '2026-4', null, (select id from public.lista_midias_catalogo where titulo = 'Chitose-kun wa Ramune Bin no Naka'));

-- Regra: pai/raiz ja concluido ou sendo assistido por algum usuario -> entrada nova entra como "planejado" pra ele.
-- Bang Dream! e Kusuriya no Hitorigoto concluidos por Kevin Kley e Keize Leal.
insert into public.lista_midia_status (midia_id, user_id, status, updated_at)
select c.id, u.id, 'planejado', now()
from public.lista_midias_catalogo c
cross join public.usuarios u
where c.titulo in (
    'BanG Dream! Ave Mujica: Prima Aurora',
    'Ave Mujica Manner Kouza Gekijou',
    'Kusuriya no Hitorigoto Movie: Bouhi no Hihou'
  )
  and u.nome in ('Kevin Kley', 'Keize Leal')
on conflict (midia_id, user_id) do update set status = 'planejado', updated_at = now();
