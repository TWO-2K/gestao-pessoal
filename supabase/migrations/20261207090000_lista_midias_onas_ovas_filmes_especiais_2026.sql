-- Leva de ONAs, OVAs, filmes e especiais da temporada Spring 2026 (2026-2) para o catálogo compartilhado.
-- Duplicatas já existentes no catálogo (não reinseridas): "Sousou no Frieren: ●● no Mahou",
-- "Yu-Gi-Oh! Card Game: The Chronicles", "Gensou Mangekyou: The Memories of Phantasm",
-- "GANSO! BanG Dream Chan" e "Mofusand".

insert into public.lista_midias_catalogo (titulo, tipo, ano, temporada, episodios, midia_pai_id) values
-- ONAs
('Dorohedoro Season 2', 'ona', 2026, '2026-2', 11, (select id from public.lista_midias_catalogo where titulo = 'Dorohedoro')),
('Baki-dou Part 2', 'ona', 2026, '2026-2', 12, (select id from public.lista_midias_catalogo where titulo = 'Baki (2018)')),
('Dandelion', 'ona', 2026, '2026-2', 7, null),
('Iya na Kao sare nagara Opantsu Misete Moraitai Returns', 'ona', 2026, '2026-2', 6, null),
('Nikkenichi! Non Non Zenshou Kichi', 'ona', 2026, '2026-2', 4, null),
('The Bloody Mary', 'ona', 2026, '2026-2', 1, null),
('Shounen to Gundam', 'ona', 2026, '2026-2', 1, null),
('Odekake Kozame 2nd Season', 'ona', 2026, '2026-2', null, null),
('Looney Tunes Gokko', 'ona', 2026, '2026-2', null, null),
('Fudanshi Shoukan: Isekai de Shinjuu ni Hameraremashita 11th Season', 'ona', 2026, '2026-2', 3, (select id from public.lista_midias_catalogo where titulo = 'Fudanshi Shoukan: Isekai de Shinjuu ni Hameraremashita 8th Season')),
('Pie no Mi: Oshi no Mori e Youkoso!', 'ona', 2026, '2026-2', 8, null),
('New Style', 'ona', 2026, '2026-2', 1, null),
('Damage', 'ona', 2026, '2026-2', 1, null),
('The Bullet', 'ona', 2026, '2026-2', 1, null),
('Chinhage Jinaeja', 'ona', 2026, '2026-2', 10, null),
-- OVAs
('Tensei Akujo no Kuro Rekishi OVA', 'ova', 2026, '2026-2', 1, null),
-- Filmes
('Mahouka Koukou no Rettousei Movie: Yotsuba Keishou-hen', 'filme', 2026, '2026-2', null, (select id from public.lista_midias_catalogo where titulo = 'Mahouka Koukou no Rettousei')),
('Mononoke Movie 3: Hebigami', 'filme', 2026, '2026-2', null, (select id from public.lista_midias_catalogo where titulo = 'Mononoke')),
('Saishuu Gakushou Hibike! Euphonium: Zenpen', 'filme', 2026, '2026-2', null, (select id from public.lista_midias_catalogo where titulo = 'Hibike! Euphonium')),
('Kidou Keisatsu Patlabor: EZY', 'filme', 2026, '2026-2', null, (select id from public.lista_midias_catalogo where titulo = 'Kidou Keisatsu Patlabor')),
('Meitantei Conan Movie 29: Highway no Datenshi', 'filme', 2026, '2026-2', null, (select id from public.lista_midias_catalogo where titulo = 'Detective Conan')),
('Love Live! Hasunosora Jogakuin School Idol Club Movie: Bloom Garden Party', 'filme', 2026, '2026-2', null, null),
('Keroro Gunsou Movie 6: Fukkatsu shite Sokkou Chikyuu Metsubou no Kiki de Arimasu!', 'filme', 2026, '2026-2', null, null),
('Kujira wo Yumemu', 'filme', 2026, '2026-2', null, null),
('Eri', 'filme', 2026, '2026-2', null, null),
('Zhong Kui', 'filme', 2026, '2026-2', null, null),
('Chiikawa Eiga Manner Kouza', 'filme', 2026, '2026-2', null, (select id from public.lista_midias_catalogo where titulo = 'Chiikawa')),
('Mou Hitori no Alice', 'filme', 2026, '2026-2', null, null),
('Sunlyejadeuleun Wae Dolaoji Anhneunga', 'filme', 2026, '2026-2', null, null),
('Dear My Hero', 'filme', 2026, '2026-2', null, null),
('Chichi no Yukue', 'filme', 2026, '2026-2', null, null),
-- Especiais
('Boku no Hero Academia: More', 'especial', 2026, '2026-2', null, (select id from public.lista_midias_catalogo where titulo = 'Boku no Hero Academia')),
('Re:Zero kara Hajimeru Break Time 4th Season', 'especial', 2026, '2026-2', 19, (select id from public.lista_midias_catalogo where titulo = 'Re: Zero kara Hajimeru Isekai Seikatsu')),
('Tsue to Tsurugi no Wistoria Recap', 'especial', 2026, '2026-2', null, (select id from public.lista_midias_catalogo where titulo = 'Tsue to Tsurugi no Wistoria')),
('Isekai no Sata wa Shachiku Shidai: Omoi wo Hasemashita', 'especial', 2026, '2026-2', null, (select id from public.lista_midias_catalogo where titulo = 'Isekai no Sata wa Shachiku Shidai')),
('Meitantei Conan: Hanamaru na Answer', 'especial', 2026, '2026-2', null, (select id from public.lista_midias_catalogo where titulo = 'Detective Conan')),
('Osomatsu-san 4th Season: The Matsuno Ten', 'especial', 2026, '2026-2', null, (select id from public.lista_midias_catalogo where titulo = 'Osomatsu-san')),
('Hyakushou Kizoku 3rd Season Specials', 'especial', 2026, '2026-2', 2, (select id from public.lista_midias_catalogo where titulo = 'Hyakushou Kizoku')),
('Bouken wa Tsuzuiteiru.', 'especial', 2026, '2026-2', null, null);

-- Regra: pai/raiz ja concluido por algum usuario -> entrada nova entra como "planejado" pra ele.
-- Re:Zero kara Hajimeru Isekai Seikatsu concluido por Kevin Kley e Keize Leal.
insert into public.lista_midia_status (midia_id, user_id, status, updated_at)
select c.id, u.id, 'planejado', now()
from public.lista_midias_catalogo c
cross join public.usuarios u
where c.titulo = 'Re:Zero kara Hajimeru Break Time 4th Season'
  and u.nome in ('Kevin Kley', 'Keize Leal')
on conflict (midia_id, user_id) do update set status = 'planejado', updated_at = now();
