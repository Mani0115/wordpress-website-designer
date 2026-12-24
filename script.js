document.addEventListener("DOMContentLoaded", () => {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!location.hash) {
    requestAnimationFrame(() => window.scrollTo({top: 0, left: 0, behavior: "auto"}));
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector(".menu-button");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("menu-open", open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    }));
  }

  const progress = document.querySelector(".scroll-progress");
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  updateProgress();
  addEventListener("scroll", updateProgress, {passive:true});
  addEventListener("resize", updateProgress);

  const revealItems = document.querySelectorAll(".section, .capability, .selected-card, .journal-cards>a, .case-studies-cards>a, .tool-tile");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:.08});
    revealItems.forEach(item => { item.classList.add("reveal"); observer.observe(item); });
  } else revealItems.forEach(item => item.classList.add("is-visible"));

  // Portfolio filtering, live search and accessible project detail modal.
  const grid = document.getElementById("work-grid");
  const search = document.getElementById("project-search");
  const empty = document.getElementById("empty-state");
  const modal = document.getElementById("project-modal");
  let activeFilter = "all";
  const projects = window.portfolioProjects || [];
  const categoryFor = p => ["Healthcare","Technology","Services"].includes(p.category) ? p.category : "Other";
  const renderProjects = () => {
    if (!grid) return;
    const term = (search?.value || "").trim().toLowerCase();
    const filtered = projects.filter(p => (activeFilter === "all" || categoryFor(p) === activeFilter) &&
      `${p.title} ${p.category}`.toLowerCase().includes(term));
    grid.innerHTML = filtered.map((p,i) => {
      const idx = String(projects.indexOf(p)+1).padStart(2,"0");
      return `<article class="work-card">
        <button class="work-preview" type="button" data-project="${projects.indexOf(p)}" aria-label="Open details for ${esc(p.title)}">
          <span class="work-preview-image"><img src="${p.image}" alt="${esc(p.title)} website screenshot" loading="lazy"></span>
          
          <span class="work-card-number">${idx}</span>
        </button>
        <div class="work-card-info"><div><span>${esc(p.category.toUpperCase())}</span><h3>${esc(p.title)}</h3></div><span class="work-card-arrow">↗</span></div>
      </article>`;
    }).join("");
    if (empty) empty.hidden = filtered.length !== 0;
    attachHoverScroll(grid);
  };
  renderProjects();
  document.querySelectorAll(".filter-button").forEach(button => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach(b => {
      b.classList.toggle("active", b === button);
      b.setAttribute("aria-pressed", String(b === button));
    });
    renderProjects();
  }));
  search?.addEventListener("input", renderProjects);

  let modalTrigger = null;
  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open","social-image-only");
    modal.setAttribute("aria-hidden","true");
    document.body.classList.remove("modal-open");
    if (modalTrigger && typeof modalTrigger.focus === "function") modalTrigger.focus();
  };
  grid?.addEventListener("click", e => {
    const button = e.target.closest("[data-project]");
    if (!button || !modal) return;
    modalTrigger = button;
    const p = projects[Number(button.dataset.project)];
    document.getElementById("modal-image").src = p.image;
    document.getElementById("modal-image").alt = `${p.title} website screenshot`;
    document.getElementById("modal-category").textContent = p.category.toUpperCase();
    document.getElementById("modal-title").textContent = p.title;
    document.getElementById("modal-description").textContent = p.summary;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden","false");
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close").focus();
  });
  document.querySelectorAll(".social-post-open").forEach(button => button.addEventListener("click", () => {
    if (!modal) return;
    modalTrigger = button;
    const image = button.dataset.socialPost;
    const label = button.dataset.socialLabel || "Social media creative";
    const modalImage = document.getElementById("modal-image");
    modalImage.src = image;
    modalImage.alt = label;
    modal.classList.add("social-image-only");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden","false");
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close").focus();
  }));
  modal?.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click",closeModal));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});

  // Use hover previews for desktop and load interactive players on demand.
  const videos = [
    ["3G4ANvJ7740","AI video / 01"],["fyX0y_nvT4Y","AI video / 02"],
    ["G23KHH_clw8","AI video / 03"],["e8QxtvoYDlM","AI video / 04"],
    ["Ottoy4NFD8k","AI video / 05"],["DKL6CRFTsjg","AI video / 06"],
    ["S4Eo_Cm8y6c","AI video / 07"],["r_xAqdxL2GM","AI video / 08"],
    ["XKA8Z0UyAS4","AI video / 09"],["xOMKhHOxfds","AI video / 10"],
    ["TzpUqxtnN_I","AI video / 11"],["ZFkSZWgWleY","AI video / 12"],
    ["EU_vgTtBN0E","AI video / 13"],["71NC-89tTAg","AI video / 14"],
    ["N5BPcWz2Xqw","AI video / 15"],["DGCEicBKhug","AI video / 16"],
    ["Yum_qXSHHEQ","AI video / 17"],["ynLxrxvUwCk","AI video / 18"],
    ["G3gVn1aobAA","AI video / 19"],["_OK9RynXkVY","AI video / 20"],
    ["h3sHVdykZQI","AI video / 21"],["FHzQ10yqSRs","AI video / 22"],
    ["DGft5tdrFFE","AI video / 23"],["yziHHCI1g9s","AI video / 24"],
    ["ZGTI-d_8SNo","AI video / 25"],["FrEuZd0ul04","AI video / 26"],
    ["l1sb_f8EgN0","AI video / 27"],["wdsVY6U1Pzc","AI video / 28"],
    ["-cJWuZnUzvU","AI video / 29"],["z-WmvFB9OrI","AI video / 30"],
    ["0gvOqzap2PI","AI video / 31"],["2fHrDXjrJCY","AI video / 32"],
    ["PTdNWn0smIY","AI video / 33"],["zy_qI2shd1w","AI video / 34"],
    ["vsbXpaohBBU","AI video / 35"],["WbGE0rG_5sQ","AI video / 36"],
    ["2VfiCo71spg","AI video / 37"],["ai2Z_E2HB_M","AI video / 38"]
  ];
  const videoGallery = document.getElementById("video-gallery");
  if (videoGallery) {
    const createVideoPreview = id => {
      const iframe = document.createElement("iframe");
      const origin = /^https?:$/.test(window.location.protocol) ? window.location.origin : "";
      const params = new URLSearchParams({
        autoplay:"1",
        controls:"0",
        mute:"1",
        playsinline:"1",
        rel:"0",
        loop:"1",
        playlist:id
      });
      if (origin) params.set("origin", origin);
      iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(id)}?${params}`;
      iframe.title = "Muted video preview";
      iframe.className = "short-player short-player-preview";
      iframe.loading = "eager";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allow = "autoplay; encrypted-media; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("aria-hidden", "true");
      iframe.tabIndex = -1;
      return iframe;
    };

    const createVideoPlayer = (id, label) => {
      const iframe = document.createElement("iframe");
      const params = new URLSearchParams({
        autoplay:"1",
        playsinline:"1",
        rel:"0"
      });
      iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(id)}?${params}`;
      iframe.title = label;
      iframe.className = "short-player";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allow = "autoplay; encrypted-media; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.setAttribute("allowfullscreen", "");
      return iframe;
    };

    videoGallery.innerHTML = videos.map(([id,label])=>`
      <article class="short-card"><button class="short-poster" data-video="${id}" data-video-label="${label}" type="button" aria-label="Play ${label} in the embedded player">
        <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"><span class="short-play">▶</span><span class="short-label">${label}</span>
      </button><button class="short-watch" data-video="${id}" data-video-label="${label}" type="button">Watch here <span aria-hidden="true">▶</span></button></article>`).join("");
    const videoInstructions = videoGallery.closest(".video-work-section")?.querySelector(".video-heading p");
    if (videoInstructions) videoInstructions.textContent = "Hover to preview, or select a video to play it here.";

    videoGallery.querySelectorAll(".short-card").forEach(card => {
      card.querySelectorAll("[data-video]").forEach(button => {
        button.addEventListener("click", () => {
          const player = card.querySelector(".short-player:not(.short-player-preview)");
          if (player) {
            player.src = player.src;
            return;
          }
          card.querySelector(".short-player-preview")?.remove();
          const poster = card.querySelector(".short-poster");
          if (poster) {
            poster.replaceWith(createVideoPlayer(button.dataset.video, button.dataset.videoLabel));
          }
        });
      });
      card.addEventListener("pointerenter", event => {
        if (event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        const poster = card.querySelector("[data-video]");
        if (!poster || card.querySelector(".short-player-preview")) return;
        card.insertBefore(createVideoPreview(poster.dataset.video), poster);
      });
      card.addEventListener("pointerleave", () => {
        card.querySelector(".short-player-preview")?.remove();
      });
    });
  }
});
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

// Independent portfolio tabs
const portfolioTabs = [...document.querySelectorAll('.portfolio-tab')];
function activatePortfolioTab(tab, moveFocus=false){
  portfolioTabs.forEach(t=>{const active=t===tab;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;});
  document.querySelectorAll('.portfolio-panel').forEach(panel=>{const active=panel.id===tab.dataset.panel;panel.hidden=!active;panel.classList.toggle('active',active);});
  if(moveFocus) tab.focus();
}
portfolioTabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>activatePortfolioTab(tab));
  tab.addEventListener('keydown',event=>{
    let next=index;
    if(event.key==='ArrowRight') next=(index+1)%portfolioTabs.length;
    else if(event.key==='ArrowLeft') next=(index-1+portfolioTabs.length)%portfolioTabs.length;
    else if(event.key==='Home') next=0;
    else if(event.key==='End') next=portfolioTabs.length-1;
    else return;
    event.preventDefault();activatePortfolioTab(portfolioTabs[next],true);
  });
});

const initialHash = location.hash.slice(1);
const hashTab = portfolioTabs.find(tab => tab.dataset.panel === initialHash);
if (hashTab) {
  activatePortfolioTab(hashTab);
  requestAnimationFrame(() => {
    document.getElementById(initialHash)?.scrollIntoView({block:"start"});
  });
}

// Count-up achievements, preserving the plus sign and respecting reduced motion.
const countEls=document.querySelectorAll('[data-count]');
if(countEls.length && "IntersectionObserver" in window){const countObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target,target=Number(el.dataset.count);if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.firstChild.textContent=target;countObserver.unobserve(el);return;}const start=performance.now(),duration=1300;function tick(now){const t=Math.min(1,(now-start)/duration),value=Math.round(target*(1-Math.pow(1-t,3)));el.firstChild.textContent=value;if(t<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);countObserver.unobserve(el);}),{threshold:.55});countEls.forEach(el=>countObserver.observe(el));}

// Full-page screenshot hover preview: scroll the actual capture, never tint it.
function attachHoverScroll(root){
  root.querySelectorAll('.work-preview').forEach(card=>{
    const viewport=card.querySelector('.work-preview-image'); if(!viewport) return;
    let frame=0, direction=1, last=0;
    const step=now=>{if(!last)last=now;const delta=Math.min(32,now-last);last=now;const max=viewport.scrollHeight-viewport.clientHeight;
      if(max<=0){frame=0;return;} viewport.scrollTop+=direction*delta*.22;
      if(viewport.scrollTop>=max-1)direction=-1; if(viewport.scrollTop<=1)direction=1;
      frame=requestAnimationFrame(step);
    };
    card.addEventListener('mouseenter',()=>{direction=1;last=0;cancelAnimationFrame(frame);frame=requestAnimationFrame(step);});
    card.addEventListener('mouseleave',()=>{cancelAnimationFrame(frame);viewport.scrollTo({top:0,behavior:'smooth'});});
    card.addEventListener('focus',()=>{direction=1;last=0;frame=requestAnimationFrame(step);});
    card.addEventListener('blur',()=>{cancelAnimationFrame(frame);viewport.scrollTo({top:0,behavior:'smooth'});});
  });
}
