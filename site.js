const answers={
ja:[
['対応する Unity の環境は？','Windows x64、Unity 6000.7.0f1、URP 17.7.0 で動作確認しています。Direct3D 11 または 12 と、Compute Shader および Shader Model 4.5 対応の GPU が必要です。Built-in と HDRP はサポート対象外です。'],
['パッケージを導入するには？','プロジェクトをバックアップし、Universal 3D プロジェクトで Assets → Import Package → Custom Package から同梱の .unitypackage を選び、全項目をインポートしてください。'],
['デモでパーティクルが表示されません','Assets/ChaosParticlesURP/Demo/Chaos Showcase.unity を開き、Play を押してください。粒子は再生時に生成されます。Game ビューをクリックすると左右の矢印キーでエフェクトを切り替えられます。'],
['不具合の報告には何を書けばいいですか？','製品名とバージョン、Unity と URP のバージョン、OS、GPU、問題を再現する手順をお知らせください。Console のエラーや画面の画像があれば、個人情報を隠して添付してください。']],
en:[
['Which Unity configurations are supported?','Tested on Windows x64 with Unity 6000.7.0f1 and URP 17.7.0. You need Direct3D 11 or 12 and a GPU that supports compute shaders and Shader Model 4.5. Built-in and HDRP are unsupported.'],
['How do I install the package?','Back up your project. In a Universal 3D project, choose Assets → Import Package → Custom Package, select the included .unitypackage and import all items.'],
['Why are the demo particles invisible?','Open Assets/ChaosParticlesURP/Demo/Chaos Showcase.unity and press Play. Particles appear at runtime. Click the Game view and use the left and right arrow keys to switch effects.'],
['What should I include in a bug report?','Include the product name and version, Unity and URP versions, OS, GPU and steps to reproduce the issue. If possible, attach Console errors or screenshots with personal information removed.']]}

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
if (video) document.querySelector('.action').onclick = () => video.play().catch(() => {})
