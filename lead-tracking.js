// Google Ads lead conversion tracking: fires once per lead form submit
// or WhatsApp (wa.me) link click.
(function () {
  if (window.__btechLeadTrackingInstalled) return;
  window.__btechLeadTrackingInstalled = true;
  function fireLeadConversion() {
    if (typeof window.gtag === 'function') {
      gtag('event','conversion',{'send_to':'AW-18349506617/mt0gCPmWldwcELmA3a1E','value':1.0,'currency':'USD'});
    }
  }
  function init() {
    document.querySelectorAll('form').forEach(function (form) {
      form.addEventListener('submit', fireLeadConversion);
    });
    document.querySelectorAll('a[href*="wa.me"]').forEach(function (link) {
      link.addEventListener('click', fireLeadConversion);
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
