(function () {
    var root = document.getElementById('my-announcement-bar-root');
    if (!root) return;
  
    var data = root.dataset;
    var message = data.message || '';
    var link = data.link || '';
    var bg = data.bg || '#111827';
    var fg = data.fg || '#ffffff';
    var showClose = (data.showClose || 'true') === 'true';
    var startStr = (data.start || '').trim();
    var endStr = (data.end || '').trim();
  
    // Parse datetimes like "2025-08-14 09:00" → "2025-08-14T09:00"
    function parseDate(s) {
      if (!s) return null;
      // allow both "YYYY-MM-DD HH:mm" and ISO "YYYY-MM-DDTHH:mm"
      return new Date(s.replace(' ', 'T'));
    }
  
    var start = parseDate(startStr);
    var end = parseDate(endStr);
    var now = new Date();
  
    // Outside schedule? don't render
    if (start && now < start) return;
    if (end && now > end) return;
  
    // Dismiss key is per-message so new messages re-appear
    var dismissKey = 'myAnnouncementClosed:' + message;
    if (localStorage.getItem(dismissKey) === '1') return;
  
    // Build bar
    var bar = document.createElement('div');
    bar.className = 'my-announcement-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Store announcement');
  
    var inner = document.createElement('div');
    inner.className = 'my-announcement-bar__inner';
    inner.style.color = fg;
  
    var msgEl;
    if (link) {
      msgEl = document.createElement('a');
      msgEl.href = link;
      msgEl.rel = 'noopener nofollow';
    } else {
      msgEl = document.createElement('span');
    }
    msgEl.className = 'my-announcement-bar__message';
    msgEl.textContent = message;
  
    inner.appendChild(msgEl);
  
    if (showClose) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'my-announcement-bar__close';
      btn.setAttribute('aria-label', 'Close announcement');
      btn.innerHTML = '&times;';
      btn.addEventListener('click', function () {
        localStorage.setItem(dismissKey, '1');
        bar.remove();
        // optional: remove body offset if you add one
        document.documentElement.style.removeProperty('--my-announcement-height');
      });
      inner.appendChild(btn);
    }
  
    bar.appendChild(inner);
    document.body.prepend(bar);
  
    // Apply background after in DOM so we can measure height if needed
    bar.style.background = bg;
  
    // If your theme header is fixed, keep content from hiding under the bar
    // by adding a temporary top offset equal to bar height:
    requestAnimationFrame(function () {
      var h = bar.getBoundingClientRect().height;
      document.documentElement.style.setProperty('--my-announcement-height', h + 'px');
    });
  })();
  