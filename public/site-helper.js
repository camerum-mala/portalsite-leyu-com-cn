const config = {
  siteName: '乐鱼体育',
  siteUrl: 'https://portalsite-leyu.com.cn',
  keywords: ['体育资讯', '赛事直播', '比分查询', '运动社区', '实时数据']
};

document.addEventListener('DOMContentLoaded', function() {
  createTipCard();
  createKeywordBadges();
  createAccessInfo();
});

function createTipCard() {
  const card = document.createElement('div');
  card.className = 'site-tip-card';
  card.style.cssText = `
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 20px 25px;
    border-radius: 12px;
    margin: 20px 0;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    font-family: Arial, sans-serif;
  `;

  const title = document.createElement('h3');
  title.textContent = `欢迎来到 ${config.siteName}`;
  title.style.margin = '0 0 10px 0';
  title.style.fontSize = '1.4em';

  const desc = document.createElement('p');
  desc.textContent = '一站式体育平台，为您带来最新赛事资讯、深度数据分析和精彩直播内容。';
  desc.style.margin = '0';
  desc.style.lineHeight = '1.6';

  card.appendChild(title);
  card.appendChild(desc);

  const container = document.querySelector('.content') || document.body;
  container.prepend(card);
}

function createKeywordBadges() {
  const badgeContainer = document.createElement('div');
  badgeContainer.className = 'keyword-badges';
  badgeContainer.style.cssText = `
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 20px 0;
    padding: 10px 0;
  `;

  config.keywords.forEach(function(keyword) {
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = keyword;
    badge.style.cssText = `
      background: #e8f0fe;
      color: #1a73e8;
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 0.9em;
      font-weight: 500;
      border: 1px solid #c6dafc;
      transition: all 0.2s ease;
      cursor: default;
    `;
    badge.addEventListener('mouseenter', function() {
      this.style.background = '#1a73e8';
      this.style.color = 'white';
      this.style.transform = 'scale(1.05)';
    });
    badge.addEventListener('mouseleave', function() {
      this.style.background = '#e8f0fe';
      this.style.color = '#1a73e8';
      this.style.transform = 'scale(1)';
    });
    badgeContainer.appendChild(badge);
  });

  const container = document.querySelector('.content') || document.body;
  container.appendChild(badgeContainer);
}

function createAccessInfo() {
  const infoBox = document.createElement('div');
  infoBox.className = 'access-info';
  infoBox.style.cssText = `
    background: #f8f9fa;
    border-left: 4px solid #667eea;
    padding: 15px 20px;
    margin: 20px 0;
    border-radius: 0 8px 8px 0;
    font-family: Arial, sans-serif;
    color: #333;
  `;

  const heading = document.createElement('p');
  heading.innerHTML = `<strong>📌 访问说明</strong>`;
  heading.style.margin = '0 0 8px 0';
  heading.style.fontSize = '1.1em';

  const link = document.createElement('a');
  link.href = config.siteUrl;
  link.textContent = config.siteUrl;
  link.target = '_blank';
  link.style.color = '#1a73e8';
  link.style.textDecoration = 'none';
  link.style.fontWeight = '500';
  link.addEventListener('mouseenter', function() {
    this.style.textDecoration = 'underline';
  });
  link.addEventListener('mouseleave', function() {
    this.style.textDecoration = 'none';
  });

  const note = document.createElement('p');
  note.innerHTML = `官网地址：${link.outerHTML}<br>建议使用最新版 Chrome、Edge 或 Firefox 浏览器访问，以获得最佳体验。`;
  note.style.margin = '0';
  note.style.lineHeight = '1.8';

  infoBox.appendChild(heading);
  infoBox.appendChild(note);

  const container = document.querySelector('.content') || document.body;
  container.appendChild(infoBox);
}