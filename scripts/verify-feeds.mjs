import { execFileSync } from 'node:child_process';

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
  Accept: 'application/json, application/xml, text/xml, text/html, */*',
};

function parseRssTitles(xml) {
  const items = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  const titles = [];
  for (const block of items) {
    const m = block.match(/<title(?:\s[^>]*)?>([\s\S]*?)<\/title>/i);
    if (!m) continue;
    let t = m[1].trim().replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, '$1').trim();
    t = t
      .replace(/\s*[-–|]\s*(诗华日报|詩華日報|news\.seehua\.com)\s*$/i, '')
      .trim();
    if (t && !t.startsWith('-')) titles.push(t);
  }
  return titles;
}

function parseOrientalHtmlTitles(html) {
  const blocks = html.split('<div class="news-item">').slice(1);
  const titles = [];
  for (const b of blocks) {
    const h3 = b.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
    if (h3 && h3[1].trim()) titles.push(h3[1].replace(/<[^>]+>/g, '').trim());
  }
  return titles;
}

function verifyGuangMingViaPython() {
  const py = `
import urllib.request, json, ssl
ctx = ssl.create_default_context()
req = urllib.request.Request('https://guangming.com.my/wp-json/wp/v2/posts?per_page=10&_embed=1', headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36'})
with urllib.request.urlopen(req, timeout=12, context=ctx) as r:
    posts = json.loads(r.read().decode('utf-8'))
    titles = [p.get('title', {}).get('rendered', '') for p in posts if p.get('title', {}).get('rendered')]
    print(json.dumps(titles, ensure_ascii=False))
`;
  const out = execFileSync('python', ['-c', py], { encoding: 'utf-8' });
  return JSON.parse(out);
}

async function main() {
  const checks = [
    // Chinese (6)
    {
      name: '[ZH] Sin Chew Daily (星洲日报)',
      url: 'https://www.sinchew.com.my/ajx-api/app_headline_posts/',
      extract: (txt) => JSON.parse(txt).map((x) => x.post_title).filter(Boolean),
    },
    {
      name: '[ZH] eNanyang (南洋商报)',
      url: 'https://libra.enanyang.my/mobile_api/posts/ALL',
      extract: (txt) => (JSON.parse(txt).resource || []).map((x) => x.post_title).filter(Boolean),
    },
    {
      name: '[ZH] Guang Ming Daily (光明日报 WP API)',
      custom: verifyGuangMingViaPython,
    },
    {
      name: '[ZH] Oriental Daily (东方日报 HTML)',
      url: 'https://www.orientaldaily.com.my/news/nation',
      extract: parseOrientalHtmlTitles,
    },
    {
      name: '[ZH] China Press (中国报)',
      url: 'https://sirius.chinapress.com.my/mobile_api/posts/vw_posts_maincat_3566832',
      extract: (txt) => (JSON.parse(txt).resource || []).map((x) => x.post_title).filter(Boolean),
    },
    {
      name: '[ZH] See Hua Daily (诗华日报 Bing RSS)',
      url: 'https://www.bing.com/news/search?q=site:news.seehua.com&format=rss',
      extract: parseRssTitles,
    },

    // English (5)
    {
      name: '[EN] Malay Mail (RSS)',
      url: 'https://www.malaymail.com/feed/rss/malaysia',
      extract: parseRssTitles,
    },
    {
      name: '[EN] New Straits Times (API)',
      url: 'https://www.nst.com.my/api/articles?category=news&page_size=10',
      extract: (txt) => JSON.parse(txt).map((x) => x.title).filter(Boolean),
    },
    {
      name: '[EN] The Edge Malaysia (API)',
      url: 'https://theedgemalaysia.com/api/loadMoreCategories?offset=0&categories=malaysia',
      extract: (txt) => (JSON.parse(txt).results || []).map((x) => x.title).filter(Boolean),
    },
    {
      name: '[EN] theSun Malaysia (WP API)',
      url: 'https://cms.thesun.my/wp-json/wp/v2/posts?per_page=10&_embed=1',
      extract: (txt) => JSON.parse(txt).map((x) => x.title?.rendered).filter(Boolean),
    },
    {
      name: '[EN] The Star Malaysia (Bing RSS)',
      url: 'https://www.bing.com/news/search?q=site:thestar.com.my&format=rss',
      extract: parseRssTitles,
    },

    // Bahasa Melayu (3)
    {
      name: '[MS] Berita Harian (API)',
      url: 'https://www.bharian.com.my/api/articles?category=berita&page_size=10',
      extract: (txt) => JSON.parse(txt).map((x) => x.title).filter(Boolean),
    },
    {
      name: '[MS] Harian Metro (API)',
      url: 'https://www.hmetro.com.my/api/articles?category=mutakhir&page_size=10',
      extract: (txt) => JSON.parse(txt).map((x) => x.title).filter(Boolean),
    },
    {
      name: '[MS] Sinar Harian (Mobile API)',
      url: 'https://mapi.sinarharian.com.my/api/search/posts',
      extract: (txt) => (JSON.parse(txt).data || []).map((x) => x.title).filter(Boolean),
    },
  ];

  let failures = 0;
  for (const c of checks) {
    try {
      let titles = [];
      if (c.custom) {
        titles = c.custom();
      } else {
        const res = await fetch(c.url, { headers: HEADERS });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        titles = c.extract(await res.text());
      }
      if (titles.length === 0) throw new Error('0 valid articles returned');
      console.log(`[PASS] ${c.name}: ${titles.length} articles | Sample: "${titles[0].slice(0, 60)}"`);
    } catch (err) {
      failures++;
      console.error(`[FAIL] ${c.name}: ${err instanceof Error ? err.message : err}`);
    }
  }

  if (failures > 0) {
    process.exitCode = 1;
  }
}

main();
