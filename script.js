/* ============================================================
   单耳环小狗的一年 · 2027 手绘月历手帐
   结构：开屏封面 → 手帐目录（12 张照片贴纸 3×4 + 愿望信箱）→ 当月详情
   ============================================================ */

(() => {
  'use strict';

  // 旧浏览器兼容：Element.closest
  try {
    if (typeof Element !== 'undefined' && !Element.prototype.closest) {
      Element.prototype.closest = function (sel) {
        var node = this;
        var matches = node.matches || node.msMatchesSelector || node.webkitMatchesSelector;
        while (node && node.nodeType === 1) {
          if (matches && matches.call(node, sel)) return node;
          node = node.parentElement || node.parentNode;
        }
        return null;
      };
    }
  } catch (_) {}

  const BASE_TITLE = "2027 · 单耳环小狗的月历手帐";

  const MONTHS = [
    {
      slug: 'jan', en: 'JAN', zh: '一月', short: '1月', season: '冬', accent: '#5f86ad',
      weather: '晴，有风',
      title: '公园野餐',
      text: '在公园的草地上铺一块小垫子，带着小篮子野餐。风慢慢吹过来，草地痒痒的，小鸟也来篮子上占了个位置。',
      alt: '一月：小狗坐在公园草地上的野餐垫上，身边放着野餐篮，小鸟停在篮边',
      img: 'assets/jan.jpg',
    },
    {
      slug: 'feb', en: 'FEB', zh: '二月', short: '2月', season: '冬', accent: '#b85c52',
      weather: '晴，屋里很暖',
      title: '新年的午睡',
      text: '贴好福字，厨房里飘出饭菜香。裹着毯子在沙发上睡着了，醒来时，茶还是温的，饺子还热着。',
      alt: '二月：小狗裹着毯子在沙发上睡着，墙上贴着福字，桌上有茶和点心',
      img: 'assets/feb.jpg',
    },
    {
      slug: 'mar', en: 'MAR', zh: '三月', short: '3月', season: '春', accent: '#c9758b',
      weather: '晴，樱花开',
      title: '樱花树下',
      text: '三月是赏樱的季节。花瓣一片片从树梢飘下来，小鸟在枝头歪着脑袋看。光是站在树下，就能感受到淡淡的幸福。',
      alt: '三月：樱花树下花瓣纷飞，小鸟停在枝头，小狗拎着小布袋站在树下抬头看',
      img: 'assets/mar.jpg',
    },
    {
      slug: 'apr', en: 'APR', zh: '四月', short: '4月', season: '春', accent: '#6f9a5f',
      weather: '晴',
      title: '一局棋',
      text: '趴在桌前下棋，三个不倒翁小人在一旁观战。它们怎么推都不肯倒，倒是把棋盘上的棋子看得一愣一愣的。',
      alt: '四月：小狗趴在桌前下棋，桌上摆着棋盘和茶壶，旁边站着三个不倒翁小人',
      img: 'assets/apr.jpg',
    },
    {
      slug: 'may', en: 'MAY', zh: '五月', short: '5月', season: '春', accent: '#8f9a3a',
      weather: '晴，厨房很暖',
      title: '下厨',
      text: '系上围裙，锅里的汤咕嘟咕嘟，炒锅冒着热气。五月的一天，从认真做一顿饭开始。',
      alt: '五月：小狗系着围裙在厨房炒菜，灶上炖着汤，旁边是电饭煲',
      img: 'assets/may.jpg',
    },
    {
      slug: 'jun', en: 'JUN', zh: '六月', short: '6月', season: '夏', accent: '#3f8a77',
      weather: '晴，树荫下',
      title: '长椅上读书',
      text: '一眨眼过去半年了，时间过得真快。为了以后能吃更多好吃的，还是要认真赚钱才行。',
      alt: '六月：小狗坐在松树下的长椅上看书，椅背上的小鸟喊着 Work hard，旁边小桌上有咖啡',
      img: 'assets/jun.jpg',
    },
    {
      slug: 'jul', en: 'JUL', zh: '七月', short: '7月', season: '夏', accent: '#c2921f',
      weather: '大太阳',
      title: '农场的白菜',
      text: '在农场的小菜园里种白菜。太阳很大，提着小水壶一棵一棵地慢慢浇。城市里忙忙碌碌，偶尔回到自然里，连风都是温柔的。',
      alt: '七月：太阳下，戴草帽的小狗在农场的小菜园里给白菜浇水，蝴蝶在一旁飞',
      img: 'assets/jul.jpg',
    },
    {
      slug: 'aug', en: 'AUG', zh: '八月', short: '8月', season: '夏', accent: '#bf8232',
      weather: '傍晚，有风',
      title: '公园里的萨克斯',
      text: '在秋天的公园里吹萨克斯，音符一片片飘出来，是银杏叶的形状。风一吹，满地都是金黄色的旋律。',
      alt: '八月：小狗在秋天的公园里吹萨克斯，飘出的音符是银杏叶的形状',
      img: 'assets/aug.jpg',
    },
    {
      slug: 'sep', en: 'SEP', zh: '九月', short: '9月', season: '秋', accent: '#b85f3e',
      weather: '秋风',
      title: '九月的海',
      text: '抱着吉他唱歌，唱的是具岛直子姐姐的《九月的海》。',
      lyric: {
        jp: 'かすかに聞こえてくる　笑い声　風がさらう',
        zh: '轻微地听到 欢笑声和风吹拂的声响',
      },
      alt: '九月：小狗站在舞台上抱着吉他唱歌，麦克风前飘着音符，旁边写着日文歌词',
      img: 'assets/sep.jpg',
    },
    {
      slug: 'oct', en: 'OCT', zh: '十月', short: '10月', season: '秋', accent: '#9a6a3c',
      weather: '晴，麦香',
      title: '面包出炉',
      text: '叮——烤箱里的面包出炉了。满屋子都是麦香，连头顶也顶着一只刚烤好的。',
      alt: '十月：小狗戴着面包形状的帽子，端着烤盘，烤箱里烤着面包，架子上摆着面包',
      img: 'assets/oct.jpg',
    },
    {
      slug: 'nov', en: 'NOV', zh: '十一月', short: '11月', season: '秋', accent: '#a8627f',
      weather: '晴，有气球',
      title: '生日',
      text: '戴上生日帽，点上蜡烛。气球飘得高高的，礼物在椅子上堆成小山，小鸟在一旁等着唱生日歌。',
      alt: '十一月：小狗戴着生日帽，面前是插着蜡烛的小蛋糕，周围飘着气球，椅子上堆着礼物',
      img: 'assets/nov.jpg',
    },
    {
      slug: 'dec', en: 'DEC', zh: '十二月', short: '12月', season: '冬', accent: '#7467a0',
      weather: '雪',
      title: '织围巾',
      text: '窗外飘着雪，圣诞树亮着灯。窝在沙发里织围巾，线团滚了一地，袜子里藏着一整晚的好梦。',
      alt: '十二月：小狗窝在沙发上织围巾，线团散在地上，窗外是雪中的圣诞树',
      img: 'assets/dec.jpg',
    },
  ];

  const $ = (sel, root) => (root || document).querySelector(sel);

  const els = {
    cover: $('#cover'),
    app: $('#app'),
    openBookBtn: $('#openBookBtn'),
    bookView: $('#bookView'),
    detailView: $('#detailView'),
    photoGrid: $('#photoGrid'),
    backBtn: $('#backBtn'),

    img: $('#mainImage'),
    sheet: $('#sheet'),
    sheetZh: $('#sheetMonthZh'),
    diaryDate: $('#diaryDate'),
    weather: $('#diaryWeather'),
    monthZh: $('#storyMonthZh'),
    title: $('#storyTitle'),
    text: $('#storyText'),
    lyric: $('#diaryLyric'),
    lyricJp: $('#lyricJp'),
    lyricZh: $('#lyricZh'),
    reveals: Array.prototype.slice.call(document.querySelectorAll('[data-reveal]')),
    timeline: $('#timelineTrack'),
    prevBtn: $('#prevBtn'),
    nextBtn: $('#nextBtn'),
    playBtn: $('#playBtn'),

    lightbox: $('#lightbox'),
    lightboxImg: $('#lightboxImg'),
    lightboxCap: $('#lightboxCap'),
    lightboxClose: $('#lightboxClose'),
    lbPrev: $('#lbPrev'),
    lbNext: $('#lbNext'),

    wishForm: $('#wishForm'),
    wishText: $('#wishText'),
    wishName: $('#wishName'),
    wishCount: $('#wishCount'),
    wishTotal: $('#wishTotal'),
    wishWall: $('#wishWall'),
    wishReceipt: $('#wishReceipt'),
    receiptText: $('#receiptText'),
    receiptSign: $('#receiptSign'),
    wishAgainBtn: $('#wishAgainBtn'),
    wishSubmit: $('#wishSubmitBtn'),
    wishStatus: $('#wishStatus'),

    bgm: $('#bgm'),
    musicBtn: $('#musicBtn'),
  };

  const state = {
    index: 0,
    view: null,
    playing: false,
    timer: null,
    lightboxOpen: false,
    swipedAt: 0,
    imgAnim: null,
    revealAnims: [],
    wishes: [],
    wishSending: false,
    likesEnabled: true,
    likeBusy: null,
    musicMoved: false,
    musicDraggedAt: 0,
  };

  const reducedMotion =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;
  const pad2 = (n) => (n < 10 ? '0' + n : '' + n);

  const rgba = (hex, a) => {
    const h = hex.replace('#', '');
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  };

  const scrollTop = () => {
    try {
      if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
    } catch (_) {}
  };

  const setHash = (v) => {
    try {
      history.replaceState(null, '', v);
    } catch (_) {}
  };

  /* ---------- 构建：月份时间轴 ---------- */
  MONTHS.forEach((m, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tl-item';
    btn.dataset.index = i;
    btn.title = `${m.zh} · ${m.title}`;
    btn.setAttribute('aria-label', `${m.zh}，${m.title}`);
    btn.innerHTML = `<span class="tl-label">${m.short}</span>`;
    btn.addEventListener('click', () => {
      const dir = i === state.index ? 0 : i > state.index ? 1 : -1;
      setMonth(i, dir);
    });
    els.timeline.appendChild(btn);
  });
  const tlItems = Array.prototype.slice.call(els.timeline.children);

  /* ---------- 构建：十二张照片贴纸 ---------- */
  MONTHS.forEach((m, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'photo-sticker';
    btn.dataset.index = i;
    btn.setAttribute('aria-label', `打开${m.zh}：${m.title}`);
    btn.style.setProperty('--sticker-accent', m.accent);
    btn.innerHTML = `
      <span class="sticker-photo"><img src="${m.img}" alt="${m.alt}" loading="lazy"></span>
      <span class="sticker-season" aria-label="${m.season}季">${m.season}</span>
      <span class="sticker-cap">
        <span class="sticker-month">${m.zh}</span>
        <span class="sticker-title">${m.title}</span>
      </span>`;
    btn.addEventListener('click', () => {
      const dir = i > state.index ? 1 : i < state.index ? -1 : 0;
      openMonth(i, dir);
    });
    els.photoGrid.appendChild(btn);
  });

  /* ---------- 视图切换 ---------- */
  function setView(view) {
    state.view = view;
    document.body.dataset.view = view;
    els.cover.hidden = view !== 'cover';
    els.app.hidden = view === 'cover';
    els.bookView.hidden = view !== 'book';
    els.detailView.hidden = view !== 'detail';
  }

  function openBook(opts) {
    opts = opts || {};
    setPlaying(false);
    setView('book');
    els.app.classList.remove('is-entering');
    if (!reducedMotion && opts.animate !== false) {
      void els.app.offsetWidth;
      els.app.classList.add('is-entering');
    }
    setActiveTab('journal');
    document.title = BASE_TITLE;
    if (opts.updateHash !== false) setHash('#book');
    scrollTop();
  }

  function openMonth(index, dir) {
    dir = dir || 0;
    index = ((index % 12) + 12) % 12;
    setPlaying(false);
    setView('detail');
    setMonth(index, dir, dir !== 0);
    scrollTop();
  }

  function backToBook() {
    setPlaying(false);
    setView('book');
    document.title = BASE_TITLE;
    setHash('#book');
    scrollTop();
  }

  function showCover(updateHash) {
    if (updateHash === undefined) updateHash = true;
    setPlaying(false);
    setView('cover');
    document.title = BASE_TITLE;
    if (updateHash) setHash('#cover');
    scrollTop();
    if (!reducedMotion) {
      // 重新触发开屏的入场动画（从内页返回封面 / 重新打开时）
      ['.cover-kicker', '.cover-title', '.cover-sheet', '.cover-motto', '.cover-btn'].forEach(
        (sel) => {
          const el = $(sel);
          if (!el) return;
          el.style.animation = 'none';
          void el.offsetWidth;
          el.style.animation = '';
        }
      );
    }
  }

  /* ---------- 切换到某个月 ---------- */
  function setMonth(index, dir, animate) {
    if (dir === undefined) dir = 0;
    if (animate === undefined) animate = true;
    index = ((index % 12) + 12) % 12;
    const m = MONTHS[index];
    state.index = index;

    // 主题色（淡淡的水彩色）
    const rs = document.documentElement.style;
    rs.setProperty('--accent', m.accent);
    rs.setProperty('--accent-soft', rgba(m.accent, 0.14));
    rs.setProperty('--accent-wash', rgba(m.accent, 0.28));

    // 主图
    els.img.src = m.img;
    els.img.alt = m.alt;
    els.sheet.setAttribute('aria-label', `放大查看：${m.zh}，${m.title}`);
    els.sheetZh.textContent = m.zh;

    // 手帐日记
    els.diaryDate.textContent = `2027.${pad2(index + 1)}`;
    els.weather.textContent = m.weather;
    els.monthZh.textContent = m.zh;
    els.title.textContent = m.title;
    els.text.textContent = m.text;

    if (m.lyric) {
      els.lyric.hidden = false;
      els.lyricJp.textContent = m.lyric.jp;
      els.lyricZh.textContent = m.lyric.zh;
    } else {
      els.lyric.hidden = true;
      els.lyricJp.textContent = '';
      els.lyricZh.textContent = '';
    }

    // 时间轴状态
    tlItems.forEach((btn, i) => {
      const active = i === index;
      btn.classList.toggle('active', active);
      if (active) {
        btn.setAttribute('aria-current', 'true');
        centerTimelineItem(btn);
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    // 若大图打开中，同步更新
    if (state.lightboxOpen) {
      els.lightboxImg.src = m.img;
      els.lightboxImg.alt = m.alt;
      els.lightboxCap.textContent = `${m.en} · ${m.zh} — ${m.title}`;
      if (!reducedMotion) {
        animateEl(els.lightboxImg, [{ opacity: 0.35 }, { opacity: 1 }], {
          duration: 260,
          easing: 'ease-out',
        });
      }
    }

    document.title = `${m.zh} · ${m.title} — 单耳环小狗的月历手帐`;
    setHash(`#${m.slug}`);

    if (animate && !reducedMotion && dir !== 0) animateIn(dir);
  }

  // 旧浏览器没有 Element.animate 时直接跳过动画，不影响换图
  function animateEl(el, frames, opts) {
    if (!el || typeof el.animate !== 'function') return null;
    try {
      return el.animate(frames, opts);
    } catch (_) {
      return null;
    }
  }

  function animateIn(dir) {
    if (state.imgAnim && typeof state.imgAnim.cancel === 'function') state.imgAnim.cancel();
    state.revealAnims.forEach((a) => {
      if (a && typeof a.cancel === 'function') a.cancel();
    });
    state.revealAnims = [];

    // 轻轻的、顺顺的翻页
    state.imgAnim = animateEl(
      els.img,
      [
        {
          opacity: 0,
          transform: `translateX(${dir * 22}px) rotate(${dir * 0.6}deg) scale(0.992)`,
        },
        { opacity: 1, transform: 'translateX(0) rotate(0deg) scale(1)' },
      ],
      { duration: 620, easing: 'cubic-bezier(.25,.7,.25,1)', fill: 'backwards' }
    );

    const visible = els.reveals.filter((el) => !el.hidden);
    visible.forEach((el, i) => {
      const a = animateEl(
        el,
        [
          { opacity: 0, transform: 'translateY(10px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        {
          duration: 480,
          delay: 50 + i * 45,
          easing: 'cubic-bezier(.25,.7,.25,1)',
          fill: 'backwards',
        }
      );
      if (a) state.revealAnims.push(a);
    });
  }

  function go(delta) {
    if (state.view !== 'detail') return;
    setMonth(state.index + delta, delta > 0 ? 1 : -1);
  }

  // 手机端时间轴可横向滚动：切换月份时把当前项滚到中间
  const timelineWrap = $('.timeline');
  function centerTimelineItem(btn) {
    if (!timelineWrap || !(timelineWrap.scrollWidth > timelineWrap.clientWidth)) return;
    const target =
      els.timeline.offsetLeft + btn.offsetLeft - (timelineWrap.clientWidth - btn.offsetWidth) / 2;
    try {
      timelineWrap.scrollTo({
        left: Math.max(0, target),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    } catch (_) {
      /* 旧浏览器忽略 */
    }
  }

  /* ---------- 手帐目录标签（滚动定位） ---------- */
  const bookTabs = Array.prototype.slice.call(document.querySelectorAll('.book-tab'));
  const tabSections = [
    { id: 'journal', el: $('#journal') },
    { id: 'wishes', el: $('#wishes') },
    { id: 'wishes-wall', el: $('#wishes-wall') },
  ];

  function setActiveTab(id) {
    bookTabs.forEach((tab) => {
      const active = tab.dataset.tab === id;
      tab.classList.toggle('is-active', active);
      if (active) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    });
  }

  function updateActiveTab() {
    if (state.view !== 'book') return;
    const scrollY = typeof window.scrollY === 'number' ? window.scrollY : 0;
    const threshold = scrollY + 150;
    let current = 'journal';
    tabSections.forEach((item) => {
      const id = item.id;
      const el = item.el;
      if (!el || typeof el.getBoundingClientRect !== 'function') return;
      const top = el.getBoundingClientRect().top + scrollY;
      if (top <= threshold) current = id;
    });
    setActiveTab(current);
  }

  bookTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.tab;
      setActiveTab(id);
      let target = null;
      try {
        target = document.getElementById ? document.getElementById(id) : null;
      } catch (_) {}
      if (!target) target = $('#' + id);
      if (target && typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    });
  });

  let scrollTicking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      const run = () => {
        scrollTicking = false;
        updateActiveTab();
      };
      if (typeof window.requestAnimationFrame === 'function') window.requestAnimationFrame(run);
      else run();
    },
    { passive: true }
  );

  /* ---------- 背景音乐 ---------- */
  let musicAutoArmed = true;
  let musicAutoAttempted = false;
  const musicGestureEvents = ['pointerdown', 'touchstart', 'keydown', 'click'];

  function removeMusicGestureListeners() {
    if (typeof window.removeEventListener !== 'function') return;
    musicGestureEvents.forEach((ev) => window.removeEventListener(ev, onMusicFirstGesture, true));
  }

  function onMusicFirstGesture(e) {
    // 点音乐按钮本身时不抢跑（按钮自己会切换播放/暂停）
    if (e && e.target && typeof e.target.closest === 'function' && e.target.closest('#musicBtn')) return;
    if (!musicAutoArmed) return;
    tryPlayMusic();
  }

  function tryPlayMusic() {
    if (!els.bgm || typeof els.bgm.play !== 'function') return;
    try {
      const p = els.bgm.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          musicAutoArmed = false;
          removeMusicGestureListeners();
        }).catch(() => {});
      } else {
        musicAutoArmed = false;
        removeMusicGestureListeners();
      }
    } catch (_) {}
  }

  function armMusicAutoplay() {
    if (musicAutoAttempted || !els.bgm || !els.musicBtn) return;
    musicAutoAttempted = true;
    // 1) 先直接尝试自动播放（部分浏览器 / 再次访问时允许）
    tryPlayMusic();
    // 2) 被浏览器拦截时：用户第一次点击 / 触摸 / 按键页面时自动开始
    if (musicAutoArmed && typeof window.addEventListener === 'function') {
      musicGestureEvents.forEach((ev) =>
        window.addEventListener(ev, onMusicFirstGesture, { capture: true, passive: true })
      );
    }
  }

  function syncMusicUI() {
    if (!els.musicBtn || !els.bgm) return;
    const playing = els.bgm.paused === false;
    els.musicBtn.classList.toggle('is-playing', playing);
    els.musicBtn.setAttribute('aria-pressed', String(playing));
    els.musicBtn.setAttribute(
      'aria-label',
      (playing ? '暂停' : '播放') + '背景音乐：かえりみち（归途） - himi'
    );
  }

  if (els.bgm) {
    try {
      els.bgm.volume = 0.32;
    } catch (_) {}
    const markReady = () => {
      if (els.musicBtn) els.musicBtn.hidden = false;
    };
    els.bgm.addEventListener('loadedmetadata', markReady);
    els.bgm.addEventListener('canplay', markReady);
    els.bgm.addEventListener('error', () => {
      if (els.musicBtn) els.musicBtn.hidden = true;
    });
    if (typeof els.bgm.readyState === 'number' && els.bgm.readyState >= 1) markReady();
    els.bgm.addEventListener('play', syncMusicUI);
    els.bgm.addEventListener('pause', syncMusicUI);
    // 多个 <source> 依次尝试；全部失败时隐藏按钮
    if (typeof els.bgm.querySelectorAll === 'function') {
      const sources = Array.prototype.slice.call(els.bgm.querySelectorAll('source'));
      sources.forEach((src, i) => {
        src.addEventListener('error', () => {
          if (i === sources.length - 1 && els.musicBtn) els.musicBtn.hidden = true;
        });
      });
    }
  }

  // 音乐按钮：点击播放/暂停，按住可拖动到任意位置
  function bindMusicButton() {
    const btn = els.musicBtn;
    if (!btn) return;
    const DRAG_THRESHOLD = 5;
    let drag = null;
    let moved = false;

    btn.addEventListener('pointerdown', (e) => {
      if (e.button != null && e.button !== 0) return;
      if (typeof btn.getBoundingClientRect !== 'function') return;
      const rect = btn.getBoundingClientRect();
      drag = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        offX: e.clientX - rect.left,
        offY: e.clientY - rect.top,
      };
      moved = false;
      if (typeof btn.setPointerCapture === 'function') {
        try {
          btn.setPointerCapture(e.pointerId);
        } catch (_) {}
      }
    });

    btn.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      if (!moved && Math.sqrt(dx * dx + dy * dy) < DRAG_THRESHOLD) return;
      if (!moved) {
        moved = true;
        btn.classList.add('is-dragging');
      }
      const vw = window.innerWidth || 0;
      const vh = window.innerHeight || 0;
      const w = btn.offsetWidth || 46;
      const h = btn.offsetHeight || 46;
      let left = e.clientX - drag.offX;
      let top = e.clientY - drag.offY;
      left = Math.max(8, Math.min(vw - w - 8, left));
      top = Math.max(8, Math.min(vh - h - 8, top));
      btn.style.right = 'auto';
      btn.style.bottom = 'auto';
      btn.style.left = left + 'px';
      btn.style.top = top + 'px';
      state.musicMoved = true;
    });

    const endDrag = () => {
      if (!drag) return;
      if (moved) {
        state.musicDraggedAt = Date.now();
        btn.classList.remove('is-dragging');
      }
      drag = null;
    };
    btn.addEventListener('pointerup', endDrag);
    btn.addEventListener('pointercancel', endDrag);

    btn.addEventListener('click', () => {
      // 拖动结束时浏览器仍会触发 click：忽略这次
      if (Date.now() - state.musicDraggedAt < 350) return;
      if (!els.bgm) return;
      musicAutoArmed = false;
      removeMusicGestureListeners();
      if (els.bgm.paused) {
        tryPlayMusic();
      } else if (typeof els.bgm.pause === 'function') {
        els.bgm.pause();
      }
    });

    // 窗口尺寸变化时，把拖动过的按钮拉回可视范围
    window.addEventListener('resize', () => {
      if (!state.musicMoved || typeof btn.getBoundingClientRect !== 'function') return;
      const rect = btn.getBoundingClientRect();
      const vw = window.innerWidth || 0;
      const vh = window.innerHeight || 0;
      const left = Math.max(8, Math.min(vw - rect.width - 8, rect.left));
      const top = Math.max(8, Math.min(vh - rect.height - 8, rect.top));
      btn.style.left = left + 'px';
      btn.style.top = top + 'px';
    });
  }
  bindMusicButton();
  armMusicAutoplay();

  /* ---------- 自动翻阅 ---------- */
  const PLAY_MS = 5200;

  function setPlaying(on) {
    state.playing = on;
    if (state.timer) clearInterval(state.timer);
    state.timer = null;
    els.playBtn.classList.toggle('playing', on);
    els.playBtn.setAttribute('aria-pressed', String(on));
    $('.btn-label', els.playBtn).textContent = on ? '暂停翻阅' : '自动翻阅';
    if (on) state.timer = setInterval(() => go(1), PLAY_MS);
  }

  /* ---------- 大图查看 ---------- */
  function openLightbox() {
    if (state.lightboxOpen) return;
    // 刚滑动翻页时，忽略随之而来的点击
    if (Date.now() - state.swipedAt < 400) return;
    const m = MONTHS[state.index];
    state.lightboxOpen = true;
    els.lightboxImg.src = m.img;
    els.lightboxImg.alt = m.alt;
    els.lightboxCap.textContent = `${m.en} · ${m.zh} — ${m.title}`;
    els.lightbox.classList.add('open');
    els.lightbox.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('modal-open');
    els.lightboxClose.focus();
  }

  function closeLightbox() {
    if (!state.lightboxOpen) return;
    state.lightboxOpen = false;
    els.lightbox.classList.remove('open');
    els.lightbox.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('modal-open');
    els.sheet.focus();
  }

  /* ---------- 事件绑定 ---------- */
  els.openBookBtn.addEventListener('click', () => openBook());
  els.backBtn.addEventListener('click', backToBook);

  els.prevBtn.addEventListener('click', () => go(-1));
  els.nextBtn.addEventListener('click', () => go(1));
  els.playBtn.addEventListener('click', () => setPlaying(!state.playing));

  els.sheet.addEventListener('click', openLightbox);
  els.sheet.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox();
    }
  });
  els.lightboxClose.addEventListener('click', closeLightbox);
  els.lightbox.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) closeLightbox();
  });
  els.lbPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    go(-1);
  });
  els.lbNext.addEventListener('click', (e) => {
    e.stopPropagation();
    go(1);
  });

  // 键盘
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.lightboxOpen) closeLightbox();
      return;
    }
    if (state.view !== 'detail') return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    }
  });

  // 触摸滑动（当月详情：左右滑动翻页）
  let touchX = null;
  let touchY = null;
  const stage = $('.stage');
  stage.addEventListener(
    'touchstart',
    (e) => {
      if (state.view !== 'detail' || state.lightboxOpen) return;
      const t = e.changedTouches[0];
      touchX = t.clientX;
      touchY = t.clientY;
    },
    { passive: true }
  );
  stage.addEventListener(
    'touchend',
    (e) => {
      if (touchX === null) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchX;
      const dy = t.clientY - touchY;
      touchX = null;
      touchY = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        state.swipedAt = Date.now();
        go(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  // 手动修改 #hash 时同步
  window.addEventListener('hashchange', () => {
    const h = location.hash.slice(1).toLowerCase();
    const mi = MONTHS.findIndex((m) => m.slug === h);
    if (mi >= 0) {
      if (state.view !== 'detail') {
        openMonth(mi, 0);
      } else if (mi !== state.index) {
        setMonth(mi, mi > state.index ? 1 : -1);
      }
    } else if (h === 'book') {
      if (state.view !== 'book') openBook({ updateHash: false });
    } else if (h === 'wishes') {
      if (state.view !== 'book') {
        openBook({ updateHash: false });
        const w = $('#wishes');
        if (w && w.scrollIntoView) w.scrollIntoView();
      }
    } else if (h === '' || h === 'cover') {
      if (state.view && state.view !== 'cover') showCover();
    }
  });

  /* ---------- 小狗的故事信箱 ---------- */
  /* 共享故事墙配置（可选）：
     填入 Supabase 项目的 URL 与 anon public key 后，所有访客写的故事会汇总到同一个故事墙；
     留空则故事只保存在访客自己浏览器的 localStorage 里。配置方法见 README.md。 */
  const STORY_BACKEND = {
    url: 'https://mxpigoucjdlwcapyrtuy.supabase.co',
    anonKey:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14cGlnb3VjamRsd2NhcHlydHV5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0NzcyMzMsImV4cCI6MjExMzA1MzIzM30.b3DO46xF1C8J1bKvUl70d0CEwyx6iogqFYf97WVM4Og',
    table: 'stories',
  };
  const SHARED =
    !!(STORY_BACKEND.url && STORY_BACKEND.anonKey) && typeof fetch === 'function';

  const WISH_KEY = 'single-earring-dog-stories-v1';
  const CLIENT_KEY = 'single-earring-dog-client-id';
  const WISH_MAX = 200;
  const NAME_MAX = 12;
  const DOG_WISH = Object.freeze({
    id: 'dog',
    text: '今天在公园坐了一会儿，风把叶子吹得沙沙响。没什么特别的事，但心里很安静。',
    name: '单耳环小狗',
    fixed: true,
  });

  let clientIdMemory = '';
  function getClientId() {
    if (clientIdMemory) return clientIdMemory;
    try {
      let id = localStorage.getItem(CLIENT_KEY);
      if (!id) {
        id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(CLIENT_KEY, id);
      }
      clientIdMemory = id;
    } catch (_) {
      clientIdMemory = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    }
    return clientIdMemory;
  }
  const CLIENT_ID = getClientId();

  function loadWishes() {
    try {
      const raw = localStorage.getItem(WISH_KEY);
      if (!raw) return [];
      const list = JSON.parse(raw);
      if (!Array.isArray(list)) return [];
      return list
        .filter((w) => w && typeof w.text === 'string' && w.id != null)
        .map((w) => ({
          id: String(w.id),
          text: String(w.text).slice(0, WISH_MAX),
          name: String(w.name || '').slice(0, NAME_MAX),
          likes: Math.max(0, Number(w.likes) || 0),
          liked: !!w.liked,
        }));
    } catch (_) {
      return [];
    }
  }

  function saveWishes() {
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(state.wishes));
    } catch (_) {
      /* 无痕模式或禁用存储时，仅在本次浏览中保留 */
    }
  }

  // ----- 共享模式：Supabase REST API -----
  function apiHeaders(extra) {
    return Object.assign(
      {
        apikey: STORY_BACKEND.anonKey,
        Authorization: 'Bearer ' + STORY_BACKEND.anonKey,
        'Content-Type': 'application/json',
        'x-client-id': CLIENT_ID,
      },
      extra || {}
    );
  }

  function apiUrl(path) {
    return STORY_BACKEND.url.replace(/\/$/, '') + '/rest/v1/' + path;
  }

  function fetchStories() {
    const createUrl = (withLikes) =>
      apiUrl(
        STORY_BACKEND.table +
          '?select=id,text,name,client_id,created_at' +
          (withLikes ? ',story_likes(client_id)' : '') +
          '&order=created_at.desc&limit=100'
      );
    let withLikes = true;
    return fetch(createUrl(true), { headers: apiHeaders() })
      .then((res) => {
        if (res.ok) return res;
        // 点赞表还没建时，退回不带点赞的读取，保证故事墙照常显示
        withLikes = false;
        return fetch(createUrl(false), { headers: apiHeaders() });
      })
      .then((res) => {
        if (!res.ok) throw new Error('load failed ' + res.status);
        state.likesEnabled = withLikes;
        return res.json();
      })
      .then((list) =>
        (Array.isArray(list) ? list : []).map((w) => {
          const likeRows = withLikes && Array.isArray(w.story_likes) ? w.story_likes : [];
          return {
            id: String(w.id),
            text: String(w.text || '').slice(0, WISH_MAX),
            name: String(w.name || '').slice(0, NAME_MAX),
            clientId: w.client_id ? String(w.client_id) : '',
            likes: likeRows.length,
            liked: likeRows.some((l) => l && l.client_id === CLIENT_ID),
          };
        })
      );
  }

  function postStory(text, name) {
    return fetch(apiUrl(STORY_BACKEND.table), {
      method: 'POST',
      headers: apiHeaders({ Prefer: 'return=representation' }),
      body: JSON.stringify({ text: text, name: name, client_id: CLIENT_ID }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('post failed ' + res.status);
        return res.json();
      })
      .then((rows) => {
        const row = Array.isArray(rows) ? rows[0] : rows;
        return {
          id: String(row && row.id != null ? row.id : 's' + Date.now().toString(36)),
          text: text,
          name: name,
          clientId: CLIENT_ID,
          likes: 0,
          liked: false,
        };
      });
  }

  function postLike(storyId) {
    return fetch(apiUrl('story_likes'), {
      method: 'POST',
      headers: apiHeaders(),
      body: JSON.stringify({ story_id: storyId, client_id: CLIENT_ID }),
    }).then((res) => {
      if (!res.ok && res.status !== 409) throw new Error('like failed ' + res.status);
    });
  }

  function removeLike(storyId) {
    return fetch(
      apiUrl(
        'story_likes?story_id=eq.' +
          encodeURIComponent(storyId) +
          '&client_id=eq.' +
          encodeURIComponent(CLIENT_ID)
      ),
      { method: 'DELETE', headers: apiHeaders() }
    ).then((res) => {
      if (!res.ok) throw new Error('unlike failed ' + res.status);
    });
  }

  function deleteStoryRemote(id) {
    return fetch(
      apiUrl(
        STORY_BACKEND.table +
          '?id=eq.' +
          encodeURIComponent(id) +
          '&client_id=eq.' +
          encodeURIComponent(CLIENT_ID)
      ),
      { method: 'DELETE', headers: apiHeaders() }
    ).then((res) => {
      if (!res.ok) throw new Error('delete failed ' + res.status);
    });
  }

  function setWishStatus(msg, isError) {
    if (!els.wishStatus) return;
    els.wishStatus.textContent = msg || '';
    els.wishStatus.classList.toggle('is-error', !!isError);
  }

  function renderWishes(newId) {
    els.wishWall.textContent = '';
    const all = [DOG_WISH].concat(state.wishes);
    all.forEach((w) => {
      const note = document.createElement('article');
      note.className = 'wish-note' + (w.fixed ? ' wish-note--dog' : '');
      if (newId && w.id === newId) note.classList.add('is-new');

      const text = document.createElement('p');
      text.className = 'wish-text';
      text.textContent = w.text;

      const sign = document.createElement('p');
      sign.className = 'wish-sign';
      sign.textContent = '—— ' + (w.name || '路过的人');

      note.appendChild(text);
      note.appendChild(sign);

      // 本地模式：都能删；共享模式：只能删自己写的
      const canDelete = !w.fixed && (!SHARED || w.clientId === CLIENT_ID);
      if (canDelete) {
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'wish-del';
        del.dataset.id = w.id;
        del.setAttribute('aria-label', '删除这张纸条');
        del.textContent = '×';
        note.appendChild(del);
      }

      // 小爱心：给别人的故事点个喜欢
      if (!w.fixed && (!SHARED || state.likesEnabled)) {
        const like = document.createElement('button');
        like.type = 'button';
        like.className = 'wish-like' + (w.liked ? ' is-liked' : '');
        like.dataset.id = w.id;
        like.setAttribute('aria-pressed', String(!!w.liked));
        like.setAttribute('aria-label', (w.liked ? '取消喜欢' : '喜欢') + '这张纸条');
        like.innerHTML = `<svg class="heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.2c-2.2-1.5-7.4-5.1-9-9.1-1.3-3.3.7-6.7 4.1-6.7 2 0 3.6 1.1 4.9 2.9 1.3-1.8 2.9-2.9 4.9-2.9 3.4 0 5.4 3.4 4.1 6.7-1.6 4-6.8 7.6-9 9.1z"/></svg><span class="like-count">${w.likes || 0}</span>`;
        note.appendChild(like);
      }
      els.wishWall.appendChild(note);
    });

    const total = state.wishes.length + 1;
    els.wishTotal.textContent = total > 1 ? `已有 ${total} 个故事` : '';
  }

  function updateWishCount() {
    els.wishCount.textContent = `${(els.wishText.value || '').length} / ${WISH_MAX}`;
  }

  function showReceipt(text, name) {
    els.receiptText.textContent = text;
    els.receiptSign.textContent = '—— ' + (name || '路过的人');
    els.wishForm.hidden = true;
    els.wishReceipt.hidden = false;
    els.wishReceipt.classList.remove('is-show');
    void els.wishReceipt.offsetWidth; // 重新触发动画
    els.wishReceipt.classList.add('is-show');
  }

  function resetWishForm() {
    els.wishReceipt.hidden = true;
    els.wishReceipt.classList.remove('is-show');
    els.wishForm.hidden = false;
    els.wishText.value = '';
    els.wishName.value = '';
    updateWishCount();
    setWishStatus('');
    try {
      els.wishText.focus();
    } catch (_) {}
  }

  function finishWishSubmit(text, name) {
    els.wishText.value = '';
    els.wishName.value = '';
    updateWishCount();
    showReceipt(text, name);
  }

  els.wishText.addEventListener('input', updateWishCount);

  els.wishForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = (els.wishText.value || '').trim().slice(0, WISH_MAX);
    if (!text) {
      els.wishText.focus();
      return;
    }
    const name = (els.wishName.value || '').trim().replace(/\s+/g, ' ').slice(0, NAME_MAX);
    setWishStatus('');

    if (SHARED) {
      if (state.wishSending) return;
      state.wishSending = true;
      if (els.wishSubmit) els.wishSubmit.disabled = true;
      setWishStatus('正在投进信箱……');
      postStory(text, name)
        .then((saved) => {
          state.wishes.unshift(saved);
          renderWishes(saved.id);
          setWishStatus('');
          finishWishSubmit(text, name);
        })
        .catch(() => {
          setWishStatus('网络好像开小差了，稍后再试一次吧。', true);
        })
        .then(() => {
          state.wishSending = false;
          if (els.wishSubmit) els.wishSubmit.disabled = false;
        });
      return;
    }

    const id = 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    state.wishes.unshift({ id, text, name, likes: 0, liked: false });
    if (state.wishes.length > 100) state.wishes.length = 100;
    saveWishes();
    renderWishes(id);
    finishWishSubmit(text, name);
  });

  els.wishAgainBtn.addEventListener('click', resetWishForm);

  function updateLikeButton(btn, w) {
    btn.classList.toggle('is-liked', !!w.liked);
    btn.setAttribute('aria-pressed', String(!!w.liked));
    btn.setAttribute('aria-label', (w.liked ? '取消喜欢' : '喜欢') + '这张纸条');
    const countEl = typeof btn.querySelector === 'function' ? btn.querySelector('.like-count') : null;
    if (countEl) countEl.textContent = String(w.likes || 0);
    btn.classList.remove('just-liked');
    if (w.liked) {
      void btn.offsetWidth;
      btn.classList.add('just-liked');
    }
  }

  function handleLikeClick(btn) {
    const id = btn.dataset.id;
    const w = state.wishes.find((x) => x.id === id);
    if (!w) return;
    if (!state.likeBusy) state.likeBusy = new Set();
    if (state.likeBusy.has(id)) return;
    const nextLiked = !w.liked;
    const apply = () => {
      w.liked = nextLiked;
      w.likes = Math.max(0, (w.likes || 0) + (nextLiked ? 1 : -1));
      if (!SHARED) saveWishes();
      updateLikeButton(btn, w);
    };
    if (SHARED) {
      state.likeBusy.add(id);
      const action = nextLiked ? postLike(id) : removeLike(id);
      action
        .then(() => {
          state.likeBusy.delete(id);
          apply();
        })
        .catch(() => {
          state.likeBusy.delete(id);
        });
      return;
    }
    apply();
  }

  els.wishWall.addEventListener('click', (e) => {
    const likeBtn =
      e.target && typeof e.target.closest === 'function' ? e.target.closest('.wish-like') : null;
    if (likeBtn) {
      handleLikeClick(likeBtn);
      return;
    }
    const btn =
      e.target && typeof e.target.closest === 'function' ? e.target.closest('.wish-del') : null;
    if (!btn) return;
    const id = btn.dataset.id;
    const doDelete = () => {
      state.wishes = state.wishes.filter((w) => w.id !== id);
      if (!SHARED) saveWishes();
      renderWishes();
    };
    if (SHARED) {
      deleteStoryRemote(id)
        .then(doDelete)
        .catch(() => {});
      return;
    }
    doDelete();
  });

  /* ---------- 初始化 ---------- */
  state.wishes = [];
  renderWishes();
  updateWishCount();
  if (SHARED) {
    fetchStories()
      .then((list) => {
        state.wishes = list;
        renderWishes();
      })
      .catch(() => {});
  } else {
    state.wishes = loadWishes();
    renderWishes();
  }

  // 首次打开：只有直接指向某个月的链接才跳过开屏；其余（包括 #book / #wishes）都先展示开屏
  const initialSlug = location.hash.slice(1).toLowerCase();
  const initialMonth = MONTHS.findIndex((m) => m.slug === initialSlug);
  if (initialMonth >= 0) {
    setView('detail');
    setMonth(initialMonth, 0, false);
  } else {
    showCover(false);
  }

  // 空闲时预加载其余图片
  window.addEventListener('load', () => {
    setTimeout(() => {
      MONTHS.forEach((m) => {
        const im = new Image();
        im.src = m.img;
      });
    }, 300);
  });
})();
