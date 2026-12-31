(function () {
  // BibTeX copy buttons (hidden without JavaScript)
  document.querySelectorAll('.bibbtn').forEach(function (b) {
    b.hidden = false;
    b.addEventListener('click', function () {
      var text = b.getAttribute('data-bib');
      var done = function () {
        var old = b.textContent; b.textContent = '[Copied]';
        setTimeout(function () { b.textContent = old; }, 1500);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { window.prompt('Copy BibTeX:', text); });
      } else { window.prompt('Copy BibTeX:', text); }
    });
  });
  // Print button on CV page
  document.querySelectorAll('[data-print]').forEach(function (b) {
    b.hidden = false;
    b.addEventListener('click', function () { window.print(); });
  });
})();
