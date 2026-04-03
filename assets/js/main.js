/**
 * Persona - Ana JavaScript
 * Ortak davranışlar, tab geçişleri, boş state
 */

// Sayfa açıldığında yukarı–aşağı sıçramayı engelle: hep en üstte kalsın
(function () {
  if (typeof history !== 'undefined' && history.scrollRestoration) history.scrollRestoration = 'manual';
  function stickTop() { window.scrollTo(0, 0); }
  stickTop();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', stickTop);
  }
  window.addEventListener('load', function () {
    stickTop();
    requestAnimationFrame(stickTop);
    setTimeout(stickTop, 50);
    setTimeout(stickTop, 150);
    setTimeout(stickTop, 300);
  });
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) stickTop();
  });
})();

document.addEventListener('DOMContentLoaded', function () {
  window.scrollTo(0, 0);
  // Tab geçişleri (sayfa içi sekmeler)
  document.querySelectorAll('.tabs-persona .tab-link').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var parent = this.closest('.tabs-persona');
      if (!parent) return;
      parent.querySelectorAll('.tab-link').forEach(function (t) { t.classList.remove('active'); });
      this.classList.add('active');
      var targetId = this.getAttribute('data-tab');
      if (targetId) {
        parent.closest('.container-persona')?.querySelectorAll('.tab-pane-persona').forEach(function (p) {
          p.classList.toggle('d-none', p.id !== targetId);
        });
      }
    });
  });

  // Beğeni toggle (post-card-action-btn içinde kalp ikonu olanlar)
  document.querySelectorAll('.post-card-actions .post-card-action-btn').forEach(function (btn) {
    var svg = btn.querySelector('svg');
    if (svg && btn.querySelector('.action-count')) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        this.classList.toggle('liked');
        var countEl = this.querySelector('.action-count');
        if (countEl) {
          var n = parseInt(countEl.textContent, 10) || 0;
          countEl.textContent = this.classList.contains('liked') ? n + 1 : n - 1;
        }
      });
    }
  });

  // Sol sidebar aç/kapa (mobil + masaüstü)
  var sidebarToggle = document.querySelector('[data-sidebar-toggle]');
  var sidebar = document.getElementById('appSidebar');
  var backdrop = document.getElementById('sidebarBackdrop');
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', function () {
      sidebar.classList.toggle('is-open');
      if (backdrop) {
        backdrop.classList.toggle('is-visible', sidebar.classList.contains('is-open'));
        backdrop.setAttribute('aria-hidden', !sidebar.classList.contains('is-open'));
      }
      document.body.style.overflow = sidebar.classList.contains('is-open') ? 'hidden' : '';
    });
  }
  if (backdrop && sidebar) {
    backdrop.addEventListener('click', function () {
      sidebar.classList.remove('is-open');
      backdrop.classList.remove('is-visible');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  }

  // Kaynaklar bölümü aç/kapa (Reddit tarzı)
  document.querySelectorAll('[data-section-toggle]').forEach(function (btn) {
    var section = btn.closest('.app-sidebar-section');
    if (!section) return;
    btn.addEventListener('click', function () {
      section.classList.toggle('collapsed');
      btn.setAttribute('aria-expanded', !section.classList.contains('collapsed'));
    });
  });

  // Sidebar daralt / genişlet (navbar + sidebar içindeki tüm [data-sidebar-collapse] butonları)
  function toggleSidebarCollapse() {
    if (!sidebar) return;
    sidebar.classList.toggle('is-collapsed');
    document.body.classList.toggle('sidebar-collapsed', sidebar.classList.contains('is-collapsed'));
    var isCollapsed = sidebar.classList.contains('is-collapsed');
    document.querySelectorAll('[data-sidebar-collapse]').forEach(function (btn) {
      btn.setAttribute('aria-label', isCollapsed ? 'Sidebarı genişlet' : 'Sidebarı daralt');
      btn.setAttribute('title', isCollapsed ? 'Menüyü genişlet' : 'Menüyü daralt');
      var iconCollapse = btn.querySelector('.icon-collapse');
      var iconExpand = btn.querySelector('.icon-expand');
      if (iconCollapse) iconCollapse.style.display = isCollapsed ? 'none' : '';
      if (iconExpand) iconExpand.style.display = isCollapsed ? 'block' : 'none';
    });
  }

  document.querySelectorAll('[data-sidebar-collapse]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      toggleSidebarCollapse();
    });
  });
});
