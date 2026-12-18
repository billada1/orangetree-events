export interface Artist {
  slug: string;
  name: string;
  aka?: string; // real name or other name, shown under the stage name
  role: { en: string; tr: string };
  bio?: { en: string[]; tr: string[] };
  facts?: { label: { en: string; tr: string }; value: string }[];
  links?: { label: string; url: string }[];
  official?: boolean;
  own?: boolean;
  image?: string; // key in photos map, or a file in src/assets/artists (without .jpg)
  local?: boolean; // Sydney-based act
  instagram?: string; // handle without @
  gallery?: string[];
  slides?: string[]; // keys in photos: a full-screen slideshow behind the artist's pages and nights (each at least 1600px wide)
  spotify?: string;
  youtube?: string;
  wiki?: { en?: string; tr?: string };
  credit?: { by: string; licence: string; file: string };
}

const singer = { en: 'Singer and songwriter', tr: 'Şarkıcı, söz yazarı' };
const musician = { en: 'Musician', tr: 'Müzisyen' };
const comedian = { en: 'Comedian', tr: 'Komedyen' };

import { extra } from './artist-extra';

const list: Artist[] = [
  {
    slug: 'ilyas-yalcintas', instagram: 'ilyasyalcintas', name: 'İlyas Yalçıntaş', role: singer, image: 'ilyas-yalcintas',
    gallery: ['band', 'guitar', 'bwStage', 'crowd', 'stageWide'],
    bio: {
      en: [
        'İlyas Yalçıntaş first reached a wide audience in 2014, when his performance of “İncir” on X Factor Türkiye caught the country’s attention. A run of hits followed, including “İçimdeki Duman”, “Gel Be Gökyüzüm” and “Sadem”.',
        'His debut album, İçimdeki Duman, came out in 2016. Fans know him for his relaxed, smooth voice, his guitar playing and a live show that mixes his own songs with well-loved covers.',
      ],
      tr: [
        'İlyas Yalçıntaş adını 2014’te X Factor Türkiye’de seslendirdiği “İncir” ile duyurdu. Ardından “İçimdeki Duman”, “Gel Be Gökyüzüm” ve “Sadem” gibi sevilen şarkılar geldi.',
        'İlk albümü İçimdeki Duman 2016’da çıktı. Yumuşak sesi, gitarı ve kendi şarkılarıyla sevilen cover’ları buluşturan konserleriyle tanınıyor.',
      ],
    },
    facts: [
      { label: { en: 'Born', tr: 'Doğum' }, value: '1989, Erzincan' },
      { label: { en: 'Known for', tr: 'Bilinen şarkıları' }, value: 'İncir, İçimdeki Duman, Gel Be Gökyüzüm' },
      { label: { en: 'Debut album', tr: 'İlk albüm' }, value: 'İçimdeki Duman (2016)' },
      { label: { en: 'Award', tr: 'Ödül' }, value: 'Altın Kelebek, Best Debut by a Soloist (2015)' },
    ],
  },
  { slug: 'buray', image: 'buray', instagram: 'buraymusic', name: 'Buray', role: singer, slides: ['burayPoint', 'burayGuitar', 'burayCrowd', 'buraySydney'], gallery: ['burayPoint', 'burayGuitar', 'burayCrowd', 'buraySydney'] },
  { slug: 'teoman', image: 'teoman', instagram: 'teomanofficial', name: 'Teoman', role: { en: 'Rock singer and songwriter', tr: 'Rock şarkıcısı, söz yazarı' } },
  { slug: 'mogollar', image: 'mogollar', gallery: ['mogollarPortrait'], name: 'Moğollar', role: { en: 'Anatolian rock band, since 1967', tr: '1967’den beri Anadolu rock grubu' } },
  { slug: 'cahit-berkay', image: 'cahit-berkay', name: 'Cahit Berkay', role: { en: 'Musician, Moğollar', tr: 'Müzisyen, Moğollar' } },
  { slug: 'emrah-karaca', image: 'emrah-karaca', name: 'Emrah Karaca', role: { en: 'Lead singer, Moğollar', tr: 'Solist, Moğollar' } },
  { slug: 'tibet-agirtan', image: 'tibet-agirtan', name: 'Tibet Ağırtan', role: { en: 'Rock musician, Mavi Sakal', tr: 'Rock müzisyeni, Mavi Sakal' } },
  { slug: 'yilmaz-erdogan', image: 'yilmaz-erdogan', name: 'Yılmaz Erdoğan', role: { en: 'Actor, poet and comedian', tr: 'Oyuncu, şair, komedyen' } },
  { slug: 'koray-avci', image: 'koray-avci', name: 'Koray Avcı', role: singer },
  { slug: 'kibariye', image: 'kibariye', name: 'Kibariye', role: { en: 'Singer', tr: 'Şarkıcı' } },
  { slug: 'haluk-levent', image: 'haluk-levent', instagram: 'halukleventacil', name: 'Haluk Levent', role: { en: 'Rock singer', tr: 'Rock şarkıcısı' } },
  { slug: 'manga', image: 'manga', name: 'maNga', role: { en: 'Rock band', tr: 'Rock grubu' } },
  { slug: 'eypio', image: 'eypio', name: 'Eypio', role: { en: 'Rapper', tr: 'Rapçi' } },
  { slug: 'emre-aydin', image: 'emre-aydin', name: 'Emre Aydın', role: singer },
  { slug: 'oguz-aksac', image: 'oguz-aksac', name: 'Oğuz Aksaç', role: musician },
  { slug: 'sevcan-orhan', image: 'sevcan-orhan', instagram: 'sevcanorhan', name: 'Sevcan Orhan', role: { en: 'Folk singer', tr: 'Türkü sanatçısı' } },
  { slug: 'erkan-kolcak-kostendil', image: 'erkan-kolcak-kostendil', instagram: 'erkankeka', name: 'Erkan Kolçak Köstendil', role: { en: 'Actor, known as Vartolu in Çukur', tr: 'Oyuncu, Çukur’un Vartolu’su' } },
  { slug: 'gulben-ergen', image: 'gulben-ergen', instagram: 'gulben123', name: 'Gülben Ergen', role: { en: 'Singer', tr: 'Şarkıcı' } },
  { slug: 'isin-karaca', image: 'isin-karaca', instagram: 'isinkaraca', name: 'Işın Karaca', role: { en: 'Singer', tr: 'Şarkıcı' } },
  { slug: 'hakan-altun', image: 'hakan-altun', instagram: 'hakanaltunmusic', name: 'Hakan Altun', role: { en: 'Singer', tr: 'Şarkıcı' } },
  // Sydney acts
  { slug: 'nida-rock', image: 'nida-rock', name: 'Nida Rock', local: true, instagram: 'nida_rock', role: { en: 'Sydney band: meyhane songs, Anatolian rock and Turkish classics', tr: 'Sydney grubu: meyhane şarkıları, Anadolu rock ve Türkçe klasikler' } },
  { slug: 'austolian-dance-academy', name: 'Austolian Dance Academy', local: true, role: { en: 'Turkish folk dance academy', tr: 'Türk halk dansları akademisi' } },
  { slug: 'levent-ozkan', image: 'levent-ozkan', name: 'Levent & Özkan', local: true, instagram: 'leventartn', role: { en: 'Sydney duo; Özkan also plays as Halil & Özkan', tr: 'Sydneyli ikili; Özkan, Halil & Özkan olarak da sahnede' } },
  { slug: 'halil-ozkan', name: 'Halil & Özkan', local: true, role: { en: 'Sydney duo with live orchestra; Özkan of Levent & Özkan', tr: 'Canlı orkestralı Sydneyli ikili; Levent & Özkan’ın Özkan’ı' } },
  { slug: 'mahmut-orhan', image: 'mahmut-orhan', name: 'Mahmut Orhan', role: { en: 'DJ and producer', tr: 'DJ ve prodüktör' } },
  { slug: 'ugur-aslan', image: 'ugur-aslan', name: 'Uğur Aslan', role: { en: 'Singer and actor', tr: 'Şarkıcı ve oyuncu' } },
  { slug: 'ekin-uzunlar', image: 'ekin-uzunlar', name: 'Ekin Uzunlar', role: { en: 'Black Sea folk singer and kemençe player', tr: 'Karadeniz müziği sanatçısı, kemençe' } },
  { slug: 'nihat-ziyalan', image: 'nihat-ziyalan', name: 'Nihat Ziyalan', local: true, role: { en: 'Yeşilçam actor and poet (1936–2026)', tr: 'Yeşilçam oyuncusu ve şair (1936–2026)' } },
  { slug: 'muharrem-aslan', image: 'muharrem-aslan', name: 'Muharrem Aslan', local: true, instagram: 'muharremaslanofficial', role: { en: 'Musician and music therapist: Sounds of Anatolia', tr: 'Müzisyen ve müzik terapisti: Anadolu’nun Sesleri' } },
  { slug: 'dj-ilka', image: 'dj-ilka', name: 'DJ Ilka', aka: 'İlker Aydın', local: true, instagram: 'dj.ilka', role: { en: 'DJ, Turkish Vibes resident', tr: 'DJ, Turkish Vibes’ın DJ’i' } },
  { slug: 'dj-ada', image: 'dj-ada', name: 'DJ Göksel Ada', local: true, instagram: 'djada_goksel', role: { en: 'DJ, Turkish Vibes resident', tr: 'DJ, Turkish Vibes’ın DJ’i' } },
  { slug: 'dj-gurbz', image: 'dj-gurbz', name: 'DJ Gurbz', local: true, instagram: 'djgurbuzaslan', role: { en: 'DJ', tr: 'DJ' } },
  { slug: 'dj-baki', name: 'DJ Baki', local: true, role: { en: 'DJ', tr: 'DJ' } },
  { slug: 'ekol', image: 'ekol', name: 'EKOL', local: true, role: { en: 'Sydney Turkish band', tr: 'Sydneyli Türk grubu' } },
  { slug: 'kintala', name: 'KINTALA', local: true, role: { en: 'Sydney Turkish-Balkan band', tr: 'Sydneyli Türk-Balkan grubu' } },
  { slug: 'funkatolia', name: 'Funkatolia', local: true, role: { en: 'Sydney Turkish funk band', tr: 'Sydneyli Türk funk grubu' } },
  { slug: 'selcuk-balci', image: 'selcuk-balci', name: 'Selçuk Balcı', instagram: 'selcukbalcii', role: { en: 'Black Sea folk singer, kemençe', tr: 'Karadeniz türküleri, kemençe' } },
  { slug: 'baris-komurcuoglu', image: 'baris-komurcuoglu', name: 'Barış Kömürcüoğlu', instagram: 'bariskomurcuogluofficial', role: { en: 'Singer', tr: 'Şarkıcı' } },
  { slug: 'mehmet-erdem', image: 'mehmet-erdem', name: 'Mehmet Erdem', instagram: 'mehmetmusic', role: singer },
  { slug: 'tahir-bilgic', image: 'tahir-bilgic', instagram: 'tahircomedian', name: 'Tahir Bilgiç', local: true, role: comedian },
];

// Merge bios, facts and listening links (own data wins).
export const artists: Artist[] = list.map((a) => ({ ...extra[a.slug], ...a, bio: a.bio ?? extra[a.slug]?.bio, facts: a.facts ?? extra[a.slug]?.facts }));

export const artistBySlug = (s: string) => artists.find((a) => a.slug === s);
