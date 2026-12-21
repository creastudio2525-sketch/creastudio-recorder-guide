const status = document.querySelector('#status');
const sections = document.querySelector('#sections');
const reload = document.querySelector('#reload');
function website(url) {
  const parsed = new URL(url);
  if (parsed.protocol !== 'https:' || parsed.username || parsed.password || parsed.port || !['creastudio.co.jp', 'member.creastudio.co.jp'].includes(parsed.hostname)) throw new Error('Invalid website');
  return parsed.href;
}
async function load() {
  reload.disabled = true;
  status.textContent = 'オンラインの最新情報を読み込んでいます…';
  sections.replaceChildren();
  try {
    const response = await fetch(`content.json?v=${Date.now()}`, {cache:'no-store', signal:AbortSignal.timeout(8000)});
    if (!response.ok) throw new Error('Request failed');
    const documentData = await response.json();
    if (documentData.schemaVersion !== 1 || !Array.isArray(documentData.sections) || !documentData.sections.length || documentData.sections.length > 6) throw new Error('Invalid content');
    const fragment = document.createDocumentFragment();
    for (const item of documentData.sections) {
      for (const [key, max] of [['title',120],['body',1800],['linkLabel',100]]) if (typeof item[key] !== 'string' || !item[key].trim() || item[key].length > max) throw new Error('Invalid text');
      const section = document.createElement('section');
      const heading = document.createElement('h2'); heading.textContent = item.title;
      const body = document.createElement('p'); body.textContent = item.body;
      const link = document.createElement('a'); link.className = 'action'; link.href = website(item.url); link.textContent = item.linkLabel;
      section.append(heading, body, link);
      if (item.image) {
        const imageUrl = new URL(item.image, location.href);
        if (imageUrl.origin !== location.origin || !imageUrl.pathname.startsWith(new URL('.',location.href).pathname) || !imageUrl.pathname.endsWith('.png') || imageUrl.search || imageUrl.hash) throw new Error('Invalid image');
        const image = document.createElement('img'); image.src = `${imageUrl.href}?v=${Date.now()}`; image.alt = 'クリエスタジオSNSのQRコード'; image.width = 280; image.height = 280; image.className = 'qr';
        section.append(image);
      }
      fragment.append(section);
    }
    sections.append(fragment);
    status.textContent = 'オンラインの最新情報';
  } catch {
    status.textContent = '情報を取得できませんでした。インターネット接続を確認して、再読み込みしてください。';
  } finally { reload.disabled = false; }
}
reload.addEventListener('click', load);
load();
