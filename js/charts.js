/* ==========================================================================
   多彩贵州非遗园区 · 图表脚本(基于 Chart.js CDN)
   ========================================================================== */
(function () {
  'use strict';
  if (typeof Chart === 'undefined') return;
  var D = window.GZ_DATA;

  /* 全局配色与字体 */
  Chart.defaults.font.family = '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif';
  Chart.defaults.font.size = 12;
  Chart.defaults.color = '#6b7886';
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.legend.labels.boxWidth = 8;

  /* ---------- 月度客流折线图 ---------- */
  function monthlyVisitors() {
    var el = document.getElementById('chart-visitors');
    if (!el || !D) return;
    var data = D.operations.monthlyVisitors;
    var ctx = el.getContext('2d');
    var grad = ctx.createLinearGradient(0, 0, 0, 300);
    grad.addColorStop(0, 'rgba(30,77,123,.35)');
    grad.addColorStop(1, 'rgba(30,77,123,0)');
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.map(function (d) { return d.month; }),
        datasets: [{
          label: '客流量(万人次)',
          data: data.map(function (d) { return d.value; }),
          borderColor: '#1e4d7b',
          backgroundColor: grad,
          borderWidth: 2.5,
          fill: true,
          tension: 0.35,
          pointBackgroundColor: '#fff',
          pointBorderColor: '#c0392b',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: function (c) { return '客流 ' + c.parsed.y + ' 万人次'; } } }
        },
        scales: {
          y: { beginAtZero: true, grid: { color: 'rgba(26,34,48,.06)' }, ticks: { callback: function (v) { return v + '万'; } } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  /* ---------- 业态分布饼图 ---------- */
  function businessPie() {
    var el = document.getElementById('chart-business');
    if (!el || !D) return;
    var data = D.operations.business;
    new Chart(el.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: data.map(function (d) { return d.name; }),
        datasets: [{
          data: data.map(function (d) { return d.count; }),
          backgroundColor: data.map(function (d) { return d.color; }),
          borderWidth: 2, borderColor: '#fff'
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '58%',
        plugins: {
          legend: { position: 'right', labels: { padding: 14 } },
          tooltip: { callbacks: { label: function (c) { return c.label + ': ' + c.parsed + ' 家'; } } }
        }
      }
    });
  }

  /* ---------- 商铺升级对比柱图 ---------- */
  function shopsCompare() {
    var el = document.getElementById('chart-shops');
    if (!el || !D) return;
    new Chart(el.getContext('2d'), {
      type: 'bar',
      data: {
        labels: ['升级前', '升级后'],
        datasets: [{
          label: '商铺数量(家)',
          data: [D.operations.shopsCompare.before, D.operations.shopsCompare.after],
          backgroundColor: ['#9aa5b1', '#1e4d7b'],
          borderRadius: 6, barThickness: 64
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (c) { return c.parsed.y + ' 家'; } } } },
        scales: { y: { beginAtZero: true, grid: { color: 'rgba(26,34,48,.06)' } }, x: { grid: { display: false } } }
      }
    });
  }

  /* ---------- 展演类型分布(横向柱) ---------- */
  function showTypes() {
    var el = document.getElementById('chart-shows');
    if (!el || !D) return;
    var data = D.operations.showTypes;
    new Chart(el.getContext('2d'), {
      type: 'bar',
      data: {
        labels: data.map(function (d) { return d.name; }),
        datasets: [{
          data: data.map(function (d) { return d.count; }),
          backgroundColor: data.map(function (d) { return d.color; }),
          borderRadius: 6, barThickness: 22
        }]
      },
      options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (c) { return c.parsed.x + ' 场'; } } } },
        scales: { x: { beginAtZero: true, grid: { color: 'rgba(26,34,48,.06)' } }, y: { grid: { display: false } } }
      }
    });
  }

  /* ---------- 非遗分类分布(柱图) ---------- */
  function categoryChart() {
    var el = document.getElementById('chart-category');
    if (!el || !D) return;
    var cats = D.categories;
    var colors = ['#1e4d7b', '#c0392b', '#c9a227', '#2e9658', '#8e5db5', '#d97706', '#0891b2'];
    new Chart(el.getContext('2d'), {
      type: 'bar',
      data: {
        labels: cats.map(function (c) { return c.name; }),
        datasets: [{
          label: '非遗项目数',
          data: cats.map(function (c) { return c.count; }),
          backgroundColor: colors, borderRadius: 6, barThickness: 36
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (c) { return c.parsed.y + ' 项'; } } } },
        scales: { y: { beginAtZero: true, grid: { color: 'rgba(26,34,48,.06)' } }, x: { grid: { display: false } } }
      }
    });
  }

  /* ---------- 传承人级别分布(饼图) ---------- */
  function inheritorLevels() {
    var el = document.getElementById('chart-inheritors');
    if (!el || !D) return;
    var counts = { national: 0, provincial: 0, city: 0 };
    D.inheritors.forEach(function (m) { counts[m.level]++; });
    new Chart(el.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: ['国家级', '省级', '市级'],
        datasets: [{
          data: [counts.national, counts.provincial, counts.city],
          backgroundColor: ['#c0392b', '#1e4d7b', '#c9a227'],
          borderWidth: 2, borderColor: '#fff'
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '58%',
        plugins: { legend: { position: 'right', labels: { padding: 14 } }, tooltip: { callbacks: { label: function (c) { return c.label + ': ' + c.parsed + ' 位'; } } } }
      }
    });
  }

  /* ---------- 客流增长对比(升级前后) ---------- */
  function visitorsGrowth() {
    var el = document.getElementById('chart-visitors-growth');
    if (!el || !D) return;
    new Chart(el.getContext('2d'), {
      type: 'bar',
      data: {
        labels: ['升级前(年)', '升级后(年)'],
        datasets: [{
          label: '年客流量(万人次)',
          data: [D.operations.visitors.before, D.operations.visitors.after],
          backgroundColor: ['#9aa5b1', '#c0392b'],
          borderRadius: 6, barThickness: 64
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (c) { return c.parsed.y + ' 万人次/年'; } } } },
        scales: { y: { beginAtZero: true, grid: { color: 'rgba(26,34,48,.06)' } }, x: { grid: { display: false } } }
      }
    });
  }

  window.GZCharts = {
    monthlyVisitors: monthlyVisitors,
    businessPie: businessPie,
    shopsCompare: shopsCompare,
    showTypes: showTypes,
    categoryChart: categoryChart,
    inheritorLevels: inheritorLevels,
    visitorsGrowth: visitorsGrowth
  };
})();
