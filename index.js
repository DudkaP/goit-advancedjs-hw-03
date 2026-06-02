import{a as m,S as d,i as o}from"./assets/vendor-B0XWlCgv.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))i(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const n of t.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function r(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function i(e){if(e.ep)return;e.ep=!0;const t=r(e);fetch(e.href,t)}})();const g="56126477-561bb58c17017209cc05699d2",y="https://pixabay.com/api/";function h(a){const s={key:g,q:a,image_type:"photo",orientation:"horizontal",safesearch:!0};return m.get(y,{params:s}).then(r=>r.data)}const l=document.querySelector(".gallery"),c=document.querySelector(".loader"),b=new d(".gallery a",{captionsData:"alt",captionDelay:250});function L(a){const s=a.map(({webformatURL:r,largeImageURL:i,tags:e,likes:t,views:n,comments:f,downloads:p})=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${i}">
          <img
            class="gallery-image"
            src="${r}"
            alt="${e}"
          />
        </a>
        <ul class="gallery-info">
          <li class="info-item">
            <span class="info-label">Likes</span>
            <span class="info-value">${t}</span>
          </li>
          <li class="info-item">
            <span class="info-label">Views</span>
            <span class="info-value">${n}</span>
          </li>
          <li class="info-item">
            <span class="info-label">Comments</span>
            <span class="info-value">${f}</span>
          </li>
          <li class="info-item">
            <span class="info-label">Downloads</span>
            <span class="info-value">${p}</span>
          </li>
        </ul>
      </li>`).join("");l.insertAdjacentHTML("beforeend",s),b.refresh()}function S(){l.innerHTML=""}function v(){c.classList.remove("is-hidden")}function q(){c.classList.add("is-hidden")}const u=document.querySelector(".form");u.addEventListener("submit",w);function w(a){a.preventDefault();const s=a.currentTarget.elements["search-text"].value.trim();if(s===""){o.warning({message:"Please enter a search query!",position:"topRight"});return}S(),v(),h(s).then(r=>{if(r.hits.length===0){o.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}L(r.hits)}).catch(()=>{o.error({message:"Something went wrong. Please try again later!",position:"topRight"})}).finally(()=>{q(),u.reset()})}
//# sourceMappingURL=index.js.map
