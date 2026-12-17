const answers = {
  "ja": [
    [
      "何が収録されていますか？",
      "14種類のプレハブ、36個のプリセット、デモ、使用例3シーン、シェーダー、C# ソース、プレビュー、日英の説明書、画像付きカタログ、利用条件を収録しています。"
    ],
    [
      "Unity を開かずにプリセットを確認できますか？",
      "同梱の PresetGallery.html をブラウザで開くと、オフラインでも日英の一覧を確認できます。"
    ],
    [
      "演出プリセットで爆発が起きません",
      "演出カテゴリのプリセットを選び、プレビューの「爆発」を押してください。再生中は C# から TriggerBurst() を呼び出します。デモでは B キーで試せます。"
    ],
    [
      "粒子の周囲が光りません",
      "HDR とポストプロセスを有効にして、Bloom を設定してください。Bloom はプレビューではなくシーンで確認します。"
    ]
  ],
  "en": [
    [
      "What is included?",
      "14 prefabs, 36 presets, a demo, three example scenes, shaders, C# source, a preview tool, Japanese and English guides, an illustrated catalogue and licence terms."
    ],
    [
      "Can I browse presets without Unity?",
      "Open the included PresetGallery.html in a browser to view the bilingual catalogue offline."
    ],
    [
      "How do I trigger an Impact effect?",
      "Choose an Impact preset and click Burst in the preview. Call TriggerBurst() during play, or press B in the demo."
    ],
    [
      "Why is the glow missing?",
      "Enable HDR and post-processing, configure Bloom and check it in the scene. Bloom is not shown in the Inspector preview."
    ]
  ]
}
const faq = document.querySelector('#faq')
const langButtons = document.querySelectorAll('.langs button')
const current = new URL(location.href)
function show(lang) {
  document.documentElement.lang = lang
  if (!faq) document.title = lang === 'ja' ? 'Kituner | 製品一覧とサポート' : 'Kituner | Products and support'
  if (faq) {
    const open = Array.from(faq.children, item => item.open)
    faq.innerHTML = answers[lang].map(([q,a], i) =>
      '<details' + (open[i] ? ' open' : '') + '><summary>' + q + '</summary><p>' + a + '</p></details>'
    ).join('')
  }
  langButtons.forEach(b => b.setAttribute('aria-pressed', b.lang === lang))
  document.querySelectorAll('[data-en]').forEach(el => {
    el.dataset.ja ??= el.textContent
    el.textContent = el.dataset[lang]
  })
  for (const a of document.links) {
    if (a.pathname.endsWith('/') && a.protocol !== 'mailto:' && !a.getAttribute('href').startsWith('#')) {
      a.search = '?lang=' + lang
    }
  }
}
langButtons.forEach(b => b.onclick = () => {
  show(b.lang)
  current.hash = location.hash
  current.searchParams.set('lang', b.lang)
  history.replaceState(null, '', current)
})
const requested = current.searchParams.get('lang')
show(['ja','en'].includes(requested) ? requested : navigator.language.startsWith('ja') ? 'ja' : 'en')

const scene = document.querySelector('#scene')
const choices = document.querySelectorAll('[data-image]')
choices.forEach(b => b.onclick = () => {
  choices.forEach(other => other.setAttribute('aria-pressed', b === other))
  document.querySelector('#full').href = scene.src = b.dataset.image
  scene.alt = b.textContent
})
const video = document.querySelector('video')
if (video) {
  document.querySelectorAll('[data-time]').forEach(button => {
    button.onclick = () => {
      video.currentTime = Number(button.dataset.time)
      video.play().catch(() => video.focus())
    }
  })
}
