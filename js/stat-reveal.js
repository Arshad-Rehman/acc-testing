(function () {
  var groups = Array.prototype.slice.call(document.querySelectorAll('[data-stat-bars]'));
  if (!groups.length) return;
  if (!('IntersectionObserver' in window)) {
    groups.forEach(function (g) { g.classList.add('in-view'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  groups.forEach(function (g) { observer.observe(g); });
})();
