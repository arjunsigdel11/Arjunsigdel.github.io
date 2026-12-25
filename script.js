'use strict';

// The project list: [project, type, place, year]
const projects = [
['Lelep Ramite Saunepani agricultural road', 'New road', 'Lelep (Ward 6)', '2022/23'],
['Sanghu Bagar to Pipal Bot road', 'New road', 'Lelep (Ward 6)', '2022/23'],
['Chhiruwa-Nugden motorable wooden bridge', 'Bridge', 'Ikhabu (Ward 4)', '2021/22'],
['Siwa-Khejenim motorable wooden bridge', 'Bridge', 'Lingkhim (Ward 3)', '2021/22'],
['Tapethok-Sanghu motorable wooden bridge', 'Bridge', 'Tapethok (Ward 5)', '2021/22'],
['Sunadevi secondary school classroom building', 'Building', 'Ikhabu (Ward 4)', '2021/22'],
['Hellok-Deurali road', 'New road', 'Tapethok (Ward 5)', '2021/22'],
['Sanghu-Bipudhap-Mangchhaga tourist road', 'New road', 'Ikhabu (Ward 4)', '2021/22'],
['Sapchungwa-Sungja-Mamangkhe road', 'New road', 'Ikhabu (Ward 4)', '2021/22'],
['Sungja-Ikhabu road', 'New road', 'Khejenim (Ward 2)', '2021/22'],
['Bipudhap-Samden road repair', 'Road repair', 'Lelep (Ward 6)', '2021/22'],
['Khamthak road repair', 'Road repair', 'Tapethok (Ward 5)', '2021/22'],
['Lawajin-Lungthung-Gowatar road repair', 'Road repair', 'Lelep (Ward 6)', '2021/22'],
['Lelep-Lepchung-Madibung road repair', 'Road repair', 'Lelep (Ward 6)', '2021/22'],
['Loringden-Malbase-Sawadin-Gairi Gaun road repair', 'Road repair', 'Sawadin (Ward 1)', '2021/22'],
['Nugden-Sewalung road repair', 'Road repair', 'Ikhabu (Ward 4)', '2021/22'],
['Oitangu road repair', 'Road repair', 'Tapethok (Ward 5)', '2021/22'],
['Rabikala to Dokane road repair', 'Road repair', 'Sawadin (Ward 1)', '2021/22'],
['Rani school-Khupatal road repair', 'Road repair', 'Ikhabu (Ward 4)', '2021/22'],
['Sanghu-Bhangbari-Batase road repair', 'Road repair', 'Lelep (Ward 6)', '2021/22'],
['Satlungwa to Gairi Gaun road repair', 'Road repair', 'Sawadin (Ward 1)', '2021/22'],
['Sawadin-Khejenim road repair', 'Road repair', 'Sawadin (Ward 1)', '2021/22'],
['Selep Chok-Gumba-Tingdu-Serap road repair', 'Road repair', 'Khejenim (Ward 2)', '2021/22'],
['Sisne-Siwa-Thiwa road repair', 'Road repair', 'Lingkhim (Ward 3)', '2021/22'],
['Siwa-Fesewa-Tawa road repair', 'Road repair', 'Lingkhim (Ward 3)', '2021/22'],
['Tawa Khola-Sungsabu road repair', 'Road repair', 'Ikhabu (Ward 4)', '2021/22'],
['Tawa-Pathibhara road repair', 'Road repair', 'Lingkhim (Ward 3)', '2021/22'],
['Temrung-Chakhu-Khejenim road repair', 'Road repair', 'Sawadin (Ward 1)', '2021/22'],
['Ward 3 office road repair', 'Road repair', 'Lingkhim (Ward 3)', '2021/22'],
['Ward office-Mamangkhe-Serap road repair', 'Road repair', 'Khejenim (Ward 2)', '2021/22'],
['Membapma irrigation', 'Water and irrigation', 'Tapethok (Ward 5)', '2021/22'],
['Chhiruwa-Camping motorable wooden bridge', 'Bridge', 'Ikhabu (Ward 4)', '2020/21'],
['Dingasamba wooden bridge', 'Bridge', 'Olangchung Gola (Ward 7)', '2020/21'],
['Dongjam wooden bridge', 'Bridge', 'Olangchung Gola (Ward 7)', '2020/21'],
['Jari wooden bridge', 'Bridge', 'Olangchung Gola (Ward 7)', '2020/21'],
['Rani Pul motorable wooden bridge', 'Bridge', 'Tapethok (Ward 5)', '2020/21'],
['Sisawa Khola motorable bridge repair', 'Bridge', 'Tapethok (Ward 5)', '2020/21'],
['Siwa motorable wooden bridge', 'Bridge', 'Lingkhim (Ward 3)', '2020/21'],
['Tapethok-Ikhabu motorable wooden bridge', 'Bridge', 'Tapethok (Ward 5)', '2020/21'],
['Thongdek wooden bridge', 'Bridge', 'Olangchung Gola (Ward 7)', '2020/21'],
['Thongme wooden bridge', 'Bridge', 'Olangchung Gola (Ward 7)', '2020/21'],
['APF guest room', 'Building', 'Olangchung Gola (Ward 7)', '2020/21'],
['Bipudhap primary school building and toilet', 'Building', 'Ikhabu (Ward 4)', '2020/21'],
['Mahendra basic school ceiling', 'Building', 'Lelep (Ward 6)', '2020/21'],
['Mamangkhe vaccine centre toilet', 'Building', 'Khejenim (Ward 2)', '2020/21'],
['Parvati secondary school building', 'Building', 'Tapethok (Ward 5)', '2020/21'],
['Soduhang Lemuhang building, Muringla', 'Building', 'Lelep (Ward 6)', '2020/21'],
['Tapethok primary hospital building works', 'Building', 'Tapethok (Ward 5)', '2020/21'],
['Tashi Chhyoding Gumba toilet', 'Building', 'Lelep (Ward 6)', '2020/21'],
['Tamang community Buddhist Gumba', 'Culture and heritage', 'Ikhabu (Ward 4)', '2020/21'],
['Kekyap to Lungthung health post foot trail repair', 'Foot trail', 'Lelep (Ward 6)', '2020/21'],
['Manakamana school to Pithung foot trail repair', 'Foot trail', 'Khejenim (Ward 2)', '2020/21'],
['Sekathum-Luwa Danda-Haspokhari tourist trail', 'Foot trail', 'Lelep (Ward 6)', '2020/21'],
['Siwa Bazar-Mane Danda foot trail', 'Foot trail', 'Phaktanglung', '2020/21'],
['Tashi Gaun to Lawajin foot trail', 'Foot trail', 'Lelep (Ward 6)', '2020/21'],
['Khamthak-Saleri agricultural road', 'New road', 'Tapethok (Ward 5)', '2020/21'],
['Lapsetar-Yasang road', 'New road', 'Tapethok (Ward 5)', '2020/21'],
['Lawajin-Nuplung road', 'New road', 'Lelep (Ward 6)', '2020/21'],
['Lungthung agricultural road', 'New road', 'Lelep (Ward 6)', '2020/21'],
['Mangchhaga tourist road', 'New road', 'Ikhabu (Ward 4)', '2020/21'],
['Rani Pul-Lakchhapa road', 'New road', 'Tapethok (Ward 5)', '2020/21'],
['Rani Pul-Parvati School road', 'New road', 'Tapethok (Ward 5)', '2020/21'],
['Sanghu-Madibung road', 'New road', 'Lelep (Ward 6)', '2020/21'],
['Setowa-Khani agricultural road', 'New road', 'Ikhabu (Ward 4)', '2020/21'],
['Wakhu-Mangchhaga tourist road', 'New road', 'Ikhabu (Ward 4)', '2020/21'],
['Jonghim yak farm', 'Other', 'Olangchung Gola (Ward 7)', '2020/21'],
['Khani basic school furniture repair', 'Other', 'Ikhabu (Ward 4)', '2020/21'],
['Menthuma micro hydropower repair', 'Other', 'Tapethok (Ward 5)', '2020/21'],
['Municipality office works', 'Other', 'Tapethok (Ward 5)', '2020/21'],
['Municipality site levelling', 'Other', 'Tapethok (Ward 5)', '2020/21'],
['Olangchung Gola landslide control', 'Other', 'Olangchung Gola (Ward 7)', '2020/21'],
['Phale yak farm', 'Other', 'Lelep (Ward 6)', '2020/21'],
['Bipudhap-Samden road repair', 'Road repair', 'Ikhabu (Ward 4)', '2020/21'],
['Chakhu Danda to Mamangkhe road repair', 'Road repair', 'Khejenim (Ward 2)', '2020/21'],
['Dobhan-Lawajin road repair', 'Road repair', 'Lelep (Ward 6)', '2020/21'],
['Ijung-Panchthala ward office road repair', 'Road repair', 'Lingkhim (Ward 3)', '2020/21'],
['Ikhabu-Sungsabu road repair', 'Road repair', 'Ikhabu (Ward 4)', '2020/21'],
['Khamthak road repair', 'Road repair', 'Tapethok (Ward 5)', '2020/21'],
['Kuwapani-Thunthunwa road gabion wall', 'Road repair', 'Ikhabu (Ward 4)', '2020/21'],
['Lingden-Wakhu road repair', 'Road repair', 'Ikhabu (Ward 4)', '2020/21'],
['Loringden-Chakhu Danda road upgrade', 'Road repair', 'Sawadin (Ward 1)', '2020/21'],
['Mekwa Khola-Sungsabu road repair', 'Road repair', 'Ikhabu (Ward 4)', '2020/21'],
['Nukwa Khola-Sewalung-Khani road repair', 'Road repair', 'Ikhabu (Ward 4)', '2020/21'],
['Ongnemba agricultural road repair', 'Road repair', 'Lingkhim (Ward 3)', '2020/21'],
['Phungling-Sawadin road landslide clearing', 'Road repair', 'Sawadin (Ward 1)', '2020/21'],
['Rabikala to Dokane road repair', 'Road repair', 'Sawadin (Ward 1)', '2020/21'],
['Sanghu-Bhangbari road repair', 'Road repair', 'Lelep (Ward 6)', '2020/21'],
['Sanghu-Bipudhap road repair', 'Road repair', 'Ikhabu (Ward 4)', '2020/21'],
['Sisne-Siwa-Thiwa road repair', 'Road repair', 'Sawadin (Ward 1)', '2020/21'],
['Siwa to Gumba road repair', 'Road repair', 'Khejenim (Ward 2)', '2020/21'],
['Tawa-Thiwa landslide clearing and repair', 'Road repair', 'Lingkhim (Ward 3)', '2020/21'],
['Tingdu to Jorkhola road repair', 'Road repair', 'Khejenim (Ward 2)', '2020/21'],
['Waitangu road repair', 'Road repair', 'Tapethok (Ward 5)', '2020/21'],
['Sewalung fence and playground', 'Sports ground', 'Ikhabu (Ward 4)', '2020/21'],
['Siwa playground', 'Sports ground', 'Lingkhim (Ward 3)', '2020/21'],
['Gyapla water supply repair', 'Water and irrigation', 'Lelep (Ward 6)', '2020/21'],
['Itahari Tole water supply repair', 'Water and irrigation', 'Lelep (Ward 6)', '2020/21'],
['Muhak irrigation', 'Water and irrigation', 'Tapethok (Ward 5)', '2020/21'],
['Sawadin drinking water project', 'Water and irrigation', 'Sawadin (Ward 1)', '2020/21'],
['Sisawa motorable wooden bridge', 'Bridge', 'Tapethok (Ward 5)', '2019/20'],
['Tapethok-Ikhabu motorable wooden bridge', 'Bridge', 'Lingkhim (Ward 3)', '2019/20'],
['Ghunsa community toilet', 'Building', 'Lelep (Ward 6)', '2019/20'],
['Khejenim community building', 'Building', 'Khejenim (Ward 2)', '2019/20'],
['Lelep ward office building', 'Building', 'Lelep (Ward 6)', '2019/20'],
['Mamangkhe vaccine centre repair', 'Building', 'Khejenim (Ward 2)', '2019/20'],
['Olangchung Gola health post building', 'Building', 'Olangchung Gola (Ward 7)', '2019/20'],
['Pangpema Base Camp public toilet', 'Building', 'Lelep (Ward 6)', '2019/20'],
['Sibu school building', 'Building', 'Khejenim (Ward 2)', '2019/20'],
['Tapethok ward office building', 'Building', 'Tapethok (Ward 5)', '2019/20'],
['Dikichholing Gumba repair', 'Culture and heritage', 'Olangchung Gola (Ward 7)', '2019/20'],
['Gola Chhorten construction', 'Culture and heritage', 'Olangchung Gola (Ward 7)', '2019/20'],
['Mane repair (3 manes)', 'Culture and heritage', 'Olangchung Gola (Ward 7)', '2019/20'],
['Ghadidanda to Limba Danda foot trail repair', 'Foot trail', 'Khejenim (Ward 2)', '2019/20'],
['Hakma stone foot trail', 'Foot trail', 'Tapethok (Ward 5)', '2019/20'],
['Hangdimba foot trail and fence', 'Foot trail', 'Khejenim (Ward 2)', '2019/20'],
['Kamwang Tola to Lumrek Khola foot trail repair', 'Foot trail', 'Khejenim (Ward 2)', '2019/20'],
['Old Ward 6 to Thoshek foot trail repair', 'Foot trail', 'Khejenim (Ward 2)', '2019/20'],
['Tenuwa to Sungja foot trail repair', 'Foot trail', 'Khejenim (Ward 2)', '2019/20'],
['Chahakhu agricultural road', 'New road', 'Khejenim (Ward 2)', '2019/20'],
['Gairi Gaun road', 'New road', 'Sawadin (Ward 1)', '2019/20'],
['Ikhabu-Segungwa-Sapchungwa-Patidanda road', 'New road', 'Ikhabu (Ward 4)', '2019/20'],
['Layangba-Dokane-Bajhe agricultural road', 'New road', 'Sawadin (Ward 1)', '2019/20'],
['Mamangkhe-Bhangbari-Madibung-Lepchung-Lelep road', 'New road', 'Lelep (Ward 6)', '2019/20'],
['Mamangkhe-Serap-Sibu agricultural road', 'New road', 'Khejenim (Ward 2)', '2019/20'],
['Mamangkhe-Sungja-Ikhabu road', 'New road', 'Khejenim (Ward 2)', '2019/20'],
['Samden-Dadeni-Muringla tourist road', 'New road', 'Ikhabu (Ward 4)', '2019/20'],
['Waitangu agricultural road', 'New road', 'Tapethok (Ward 5)', '2019/20'],
['Majhgaun goat farm', 'Other', 'Lingkhim (Ward 3)', '2019/20'],
['Municipality land levelling', 'Other', 'Tapethok (Ward 5)', '2019/20'],
['Pig shed, Ikhabu', 'Other', 'Ikhabu (Ward 4)', '2019/20'],
['Solar street lights (9 lights)', 'Other', 'Phaktanglung', '2019/20'],
['Chilaune Danda-Margem road repair', 'Road repair', 'Tapethok (Ward 5)', '2019/20'],
['Khejenim-Mamangkhe road repair', 'Road repair', 'Khejenim (Ward 2)', '2019/20'],
['Lorengden-Chakhu Danda road repair', 'Road repair', 'Sawadin (Ward 1)', '2019/20'],
['Sanghu-Bipudhap road repair', 'Road repair', 'Ikhabu (Ward 4)', '2019/20'],
['Tawa-Thiwa road repair', 'Road repair', 'Lingkhim (Ward 3)', '2019/20'],
['Ward office to Sibu road repair', 'Road repair', 'Khejenim (Ward 2)', '2019/20'],
['Aaletar playground upgrade', 'Sports ground', 'Khejenim (Ward 2)', '2019/20'],
['Kisongma playground', 'Sports ground', 'Lelep (Ward 6)', '2019/20'],
['Sibu basic school playground repair', 'Sports ground', 'Khejenim (Ward 2)', '2019/20'],
['Hellok community health unit water supply', 'Water and irrigation', 'Tapethok (Ward 5)', '2019/20'],
['Khambachen research centre and Gumba water supply', 'Water and irrigation', 'Lelep (Ward 6)', '2019/20'],
['Maskoden water supply tank', 'Water and irrigation', 'Ikhabu (Ward 4)', '2019/20'],
['Shirise irrigation channel repair', 'Water and irrigation', 'Khejenim (Ward 2)', '2019/20']
];

const $ = id => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Phone menu
const menu = $('menu'), nav = $('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', e => { if (!e.target.closest('.top')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});

// Project windows
document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => {
  const d = $(b.dataset.open);
  d.showModal();
  d.scrollTop = 0;
  document.body.classList.add('lock');
}));
document.querySelectorAll('dialog').forEach(d => {
  d.querySelector('[data-close]').addEventListener('click', () => d.close());
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => document.body.classList.remove('lock'));
});

// Bar chart
const totals = {};
projects.forEach(p => { totals[p[1]] = (totals[p[1]] || 0) + 1; });
const types = Object.entries(totals).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
types.forEach(([name, n]) => {
  const li = document.createElement('li');
  const label = document.createElement('span'), box = document.createElement('span');
  const bar = document.createElement('i'), num = document.createElement('b');
  label.textContent = name;
  bar.style.width = n / types[0][1] * 100 + '%';
  num.textContent = n;
  box.append(bar);
  li.append(label, box, num);
  $('chart').append(li);
  $('type').add(new Option(name, name));
});
[...new Set(projects.map(p => p[3]))].sort().reverse().forEach(y => $('year').add(new Option(y, y)));

// Table with search and filters
const FIRST = 10;
let all = false;
function draw() {
  const words = $('q').value.toLowerCase().split(/\s+/).filter(Boolean);
  const found = projects.filter(p => {
    const text = p.join(' ').toLowerCase();
    return words.every(w => text.includes(w)) &&
      (!$('type').value || p[1] === $('type').value) &&
      (!$('year').value || p[3] === $('year').value);
  });
  const shown = all ? found : found.slice(0, FIRST);
  $('rows').replaceChildren(...shown.map(p => {
    const tr = document.createElement('tr');
    p.forEach(v => { tr.insertCell().textContent = v; });
    return tr;
  }));
  $('count').textContent = found.length
    ? `Showing ${shown.length} of ${found.length} project${found.length === 1 ? '' : 's'}.`
    : 'No projects found. Try another word or clear the filters.';
  const b = $('all-btn');
  b.hidden = found.length <= FIRST;
  b.style.display = b.hidden ? 'none' : '';
  b.textContent = all ? 'Show fewer' : `Show all ${found.length}`;
  b.setAttribute('aria-expanded', all);
}
['q', 'type', 'year'].forEach(id => $(id).addEventListener('input', () => { all = false; draw(); }));
const form = document.querySelector('.filters');
form.addEventListener('submit', e => e.preventDefault());
form.addEventListener('reset', () => setTimeout(() => { all = false; draw(); }));
$('all-btn').addEventListener('click', () => {
  all = !all;
  draw();
  if (!all) $('all').scrollIntoView();
});
draw();

// Soft fade in, numbers that count up, and the current menu link
function countUp(el) {
  const end = +el.dataset.n, start = performance.now();
  (function step(now) {
    const t = Math.min(Math.max((now - start) / 1100, 0), 1);
    el.textContent = Math.round(end * (1 - (1 - t) ** 3));
    if (t < 1) requestAnimationFrame(step);
  })(start);
}
if ('IntersectionObserver' in window) {
  const fade = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    fade.unobserve(e.target);
    if (e.target.dataset.n) countUp(e.target);
    else e.target.classList.add('in');
  }), { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll(still ? '.r' : '.r,[data-n]').forEach(el => fade.observe(el));

  const links = [...nav.querySelectorAll('a')];
  const spy = new IntersectionObserver(list => list.forEach(e => {
    const a = links.find(l => l.hash === '#' + e.target.id);
    if (!a) return;
    if (e.isIntersecting) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  }), { rootMargin: '-40% 0px -59% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));
} else {
  document.querySelectorAll('.r').forEach(el => el.classList.add('in'));
}
