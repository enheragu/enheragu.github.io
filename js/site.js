// What every page of the CV shares: the theme button, the mail address, and the [cite] buttons.
(function () {
  window.SharedUiCore.initThemeToggle();

  // The address is never written in the source, only its two halves (data-u, data-d). With data-show it becomes a
  // text and a mailto link; otherwise a click copies it, since a mailto feels broken without a mail program at hand.
  function showToast(message) {
    var toast = document.createElement('div');
    toast.className = 'mail-toast';
    toast.setAttribute('role', 'status');
    toast.textContent = message;
    toast.addEventListener('animationend', function () { toast.remove(); });
    document.body.append(toast);
  }

  document.querySelectorAll('.obf-mail').forEach(function (link) {
    var address = link.dataset.u + '@' + link.dataset.d;
    if (link.hasAttribute('data-show')) {
      link.href = 'mailto:' + address;
      link.textContent = address;
      return;
    }
    link.title = 'Copy email address';
    link.setAttribute('aria-label', 'Copy email address');
    link.addEventListener('click', function (event) {
      event.preventDefault();
      navigator.clipboard.writeText(address).then(
        function () { showToast('Email copied: ' + address); },
        function () { window.location.href = 'mailto:' + address; }
      );
    });
  });

  // [cite] buttons, written by _includes/publication_actions.html
  document.addEventListener('click', function (event) {
    var button = event.target.closest('[data-cite-key]');
    if (!button) return;
    window.SharedPublicationUI.load('/publications-data.json').then(function (entries) {
      window.SharedPublicationUI.openCitation(entries[button.dataset.citeKey]);
    });
  });
})();
