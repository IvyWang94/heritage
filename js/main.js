/* ==========================================================================
   多彩贵州非遗园区 · 公共脚本
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 图片生成助手 ---------- */
  window.imgURL = function (prompt, size) {
    size = size || 'landscape_4_3';
    return 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=' +
      encodeURIComponent(prompt) + '&image_size=' + size;
  };

  /* ---------- 顶部导航 ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('open');
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        toggle.classList.remove('open');
        nav.classList.remove('open');
      });
    });
  }

  /* ---------- 当前页高亮 ---------- */
  var path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(function (a) {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });

  /* ---------- 滚动入场(支持动态插入的元素) ---------- */
  var revealIO = null;
  function setupReveal() {
    var reveals = document.querySelectorAll('.reveal:not(.in)');
    if (!reveals.length) return;
    if (!('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
    }
    reveals.forEach(function (el) { revealIO.observe(el); });
  }
  setupReveal();
  window.GZRefreshReveal = setupReveal;

  /* ---------- 免责声明(顶部醒目横幅+页脚小字,进入页面即可看见) ---------- */
  (function () {
    var NOTICE_TEXT = '本网站仅用于学生学习人工智能数据服务课程使用，所呈现数据均来源于互联网公开数据，部份数据存在偏差，无研究意义。';
    // 顶部横幅 (注入到 <body> 第一个元素位置，一打开网页就在最顶部)
    try {
      var body = document.body;
      if (!body.querySelector('.site-notice')) {
        var notice = document.createElement('div');
        notice.className = 'site-notice';
        notice.innerHTML =
          '<span class="sn-icon">!</span>' +
          '<b>【重要声明】</b>' + NOTICE_TEXT;
        // 关闭按钮
        var closeBtn = document.createElement('button');
        closeBtn.className = 'sn-close'; closeBtn.type = 'button'; closeBtn.title = '我已知晓';
        closeBtn.innerHTML = '×';
        closeBtn.addEventListener('click', function () {
          try { notice.style.display = 'none'; } catch (e) {}
        });
        notice.appendChild(closeBtn);
        // 插入到 <body> 的第一个位置
        if (body.firstChild) body.insertBefore(notice, body.firstChild);
        else body.appendChild(notice);
        body.classList.add('has-site-notice');
      }
    } catch (e) {}

    // Footer 小字 (保留,不删除)
    try {
      var fb = document.querySelector('.site-footer .footer-bottom');
      if (fb) {
        var parent = fb.parentNode;
        if (parent && !parent.querySelector('.footer-disclaimer')) {
          var disc = document.createElement('div');
          disc.className = 'footer-disclaimer';
          disc.textContent = NOTICE_TEXT;
          parent.insertBefore(disc, fb);
        }
      }
    } catch (e) {}
  })();

  /* ---------- 数字滚动动画 ---------- */
  function animateCount(el, target, duration) {
    duration = duration || 1600;
    var start = 0;
    var startTime = null;
    function step(ts) {
      if (!startTime) startTime = ts;
      var p = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      var val = Math.round(start + (target - start) * eased);
      el.textContent = val;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  window.GZCountUp = function () {
    var els = document.querySelectorAll('[data-count]');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { animateCount(el, +el.dataset.count); });
      return;
    }
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          animateCount(e.target, +e.target.dataset.count);
          cio.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { cio.observe(el); });
  };

  /* ---------- 筛选(通用 data-cat + .is-hidden) ---------- */
  function initFilter(barSel, itemSel, countSel) {
    var bar = document.querySelector(barSel);
    if (!bar) return;
    var items = document.querySelectorAll(itemSel);
    var countEl = countSel ? document.querySelector(countSel) : null;
    var searchTerm = '';
    var activeCat = 'all';

    function apply() {
      var shown = 0;
      items.forEach(function (it) {
        var cat = it.dataset.cat;
        var name = (it.querySelector('h4, .hi-top h4, .td-name') || it).textContent.trim();
        var matchCat = activeCat === 'all' || cat === activeCat;
        var matchSearch = !searchTerm || name.toLowerCase().indexOf(searchTerm) >= 0 || it.textContent.toLowerCase().indexOf(searchTerm) >= 0;
        var show = matchCat && matchSearch;
        it.classList.toggle('is-hidden', !show);
        if (show) shown++;
      });
      if (countEl) countEl.textContent = shown;
    }

    bar.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-btn');
      if (!btn) return;
      bar.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      activeCat = btn.dataset.filter;
      apply();
    });

    var search = document.querySelector('.fb-search input');
    if (search) {
      search.addEventListener('input', function () {
        searchTerm = this.value.trim().toLowerCase();
        apply();
      });
    }
  }
  window.GZInitFilter = initFilter;
})();
