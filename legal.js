'use strict';
(() => {
  const words = {
    fr: {title:'Mentions légales et confidentialité',notice:'Mentions légales',privacy:'Confidentialité',home:'Retour à l’accueil',contact:'Contact',statement:'Un jeu indépendant et non commercial.',pending:'Version locale non publiée — date de publication à renseigner.',published:'Date de publication : '},
    en: {title:'Legal Notice and Privacy Policy',notice:'Legal Notice',privacy:'Privacy Policy',home:'Back to the home page',contact:'Contact',statement:'An independent, non-commercial game.',pending:'Unpublished local version — publication date to be confirmed.',published:'Publication date: '},
    ja: {title:'法的情報・プライバシーポリシー',notice:'法的情報',privacy:'プライバシーポリシー',home:'ホームへ戻る',contact:'お問い合わせ',statement:'独立した非営利のゲーム。',pending:'未公開のローカル版 — 公開日は未確定です。',published:'公開日：'}
  };
  function choose(requested, update) {
    const lang=Object.hasOwn(words,requested)?requested:'fr', text=words[lang];
    document.documentElement.lang=lang; document.title='Kami — '+text.title;
    document.querySelectorAll('article[data-language]').forEach(article=>{
      article.hidden=article.dataset.language!==lang;
      article.querySelectorAll('section[data-anchor]').forEach(section=>{
        section.removeAttribute('id');
      });
    });
    document.querySelector(`article[data-language="${lang}"]`).querySelectorAll('section[data-anchor]').forEach(section=>section.id=section.dataset.anchor);
    document.querySelectorAll('button[data-lang]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.lang===lang)));
    for (const [id,value] of Object.entries({'page-title':text.title,'notice-toc':text.notice,'privacy-toc':text.privacy,'home-link':text.home,'legal-statement':text.statement,'legal-notice-slot':text.notice,'privacy-policy-slot':text.privacy,'legal-contact':text.contact})) document.getElementById(id).textContent=value;
    document.getElementById('home-link').href='index.html?lang='+lang;
    document.querySelector('.legal-brand').href='index.html?lang='+lang;
    for(const anchor of ['legal-notice','privacy-policy'])document.getElementById(anchor+'-slot').href='legal.html?lang='+lang+'#'+anchor;
    const date=document.querySelector('meta[name="kami-legal-publication"]').content;
    document.getElementById('publication-status').textContent=date?text.published+new Intl.DateTimeFormat({fr:'fr-BE',en:'en-GB',ja:'ja-JP'}[lang],{dateStyle:'long',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z')):text.pending;
    const url=new URL(location.href); url.searchParams.set('lang',lang);
    if(update || new URL(location.href).searchParams.get('lang')!==lang)history.replaceState(null,'',url.pathname+url.search+url.hash);
    const anchor=location.hash.slice(1);
    if(['legal-notice','privacy-policy'].includes(anchor))document.getElementById(anchor).scrollIntoView();
  }
  document.querySelectorAll('button[data-lang]').forEach(button=>button.addEventListener('click',()=>choose(button.dataset.lang,true)));
  choose(new URL(location.href).searchParams.get('lang'),false);
})();
