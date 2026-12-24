/* ===========================================================================
   Love Racket — "we have moved" banner
   ---------------------------------------------------------------------------
   One file, no markup to add. Drop it in and add

       <script src="js/moved-banner.js" defer></script>

   before </body>. It builds its own styles and its own DOM and sits above
   everything else on the page.

   Why this exists as a drop-in rather than markup in index.html: the page
   still says 29 December in the title, the hero, the timeline and the
   footer. Those all need fixing properly in the HTML. Until that happens,
   anyone arriving from a DM, an old ad or a shared link lands on a page
   selling a date that has passed, with no explanation. This closes that gap
   in one file, today. It is not a substitute for fixing the HTML.

   It answers the three things a ticket holder actually wants to know,
   in this order, because that is the order they panic in:
     1. Is it still happening, and when
     2. Is my ticket still good
     3. How do I get my money back if I want it
   =========================================================================== */
(function () {
  'use strict';

  /* ---- the only things you should need to change ------------------- */
  var NEW_DATE  = 'Saturday 13 February 2027';
  var VENUE     = "Queen's Park Centre, Victoria Island";
  /* The address refund requests go to. CHANGE THIS if refunds are handled
     somewhere else. It is the only line here that sends a person to a human
     rather than to a fact, so it has to be an inbox somebody is reading. */
  var REFUND_TO = 'info@loveracket.co';
  var SNOOZE_DAYS = 7;          // how long a dismissal lasts
  var KEY = 'lr_moved_seen';

  function ls(k, v) {
    try {
      if (v === undefined) return window.localStorage.getItem(k);
      window.localStorage.setItem(k, v);
    } catch (e) { return null; }
  }

  var seen = Number(ls(KEY) || 0);
  if (seen && Date.now() - seen < SNOOZE_DAYS * 864e5) return;

  function track(name, params) {
    try {
      if (window.LR && window.LR.track) return window.LR.track(name, null, params);
      window.dataLayer = window.dataLayer || [];
      var o = { event: 'lr_' + name };
      if (params) for (var k in params) if (params.hasOwnProperty(k)) o[k] = params[k];
      window.dataLayer.push(o);
    } catch (e) {}
  }

  var css =
    '.lrmv{position:relative;z-index:80;background:#F52A83;color:#fff;' +
      'font-family:inherit;box-shadow:0 2px 18px rgba(0,0,0,.22)}' +
    '.lrmv-in{max-width:1120px;margin:0 auto;padding:13px max(16px,env(safe-area-inset-left,0px)) 13px max(16px,env(safe-area-inset-right,0px));' +
      'display:flex;align-items:center;gap:14px}' +
    '.lrmv-t{flex:1;min-width:0;font-weight:400;font-size:14.5px;line-height:1.5;margin:0}' +
    '.lrmv-t b{font-weight:700}' +
    '.lrmv-more{background:none;border:0;color:#fff;font-family:inherit;font-size:14.5px;' +
      'font-weight:700;text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:0}' +
    '.lrmv-x{flex:none;width:30px;height:30px;border:0;border-radius:50%;background:rgba(255,255,255,.16);' +
      'color:#fff;font-size:17px;line-height:1;cursor:pointer}' +
    '.lrmv-x:hover{background:rgba(255,255,255,.3)}' +
    '.lrmv-d{display:none;background:#1B012F;color:#F6E7F0}' +
    '.lrmv-d.open{display:block}' +
    '.lrmv-d .lrmv-in{display:block;padding-top:18px;padding-bottom:20px}' +
    '.lrmv-d p{margin:0 0 10px;font-size:14.5px;line-height:1.65}' +
    '.lrmv-d p:last-child{margin-bottom:0}' +
    '.lrmv-d a{color:#F3E029;font-weight:700}' +
    '@media(max-width:640px){.lrmv-in{align-items:flex-start}.lrmv-t{font-size:13.5px}' +
      '.lrmv-more{font-size:13.5px}}';

  var st = document.createElement('style');
  st.appendChild(document.createTextNode(css));
  document.head.appendChild(st);

  var bar = document.createElement('div');
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Event date change');
  bar.innerHTML =
    '<div class="lrmv">' +
      '<div class="lrmv-in">' +
        '<p class="lrmv-t">Love Racket has moved to <b>' + NEW_DATE + '</b>. ' +
          'Your existing ticket is valid. ' +
          '<button class="lrmv-more" type="button" aria-expanded="false">What this means</button>' +
        '</p>' +
        '<button class="lrmv-x" type="button" aria-label="Dismiss">&times;</button>' +
      '</div>' +
      '<div class="lrmv-d">' +
        '<div class="lrmv-in">' +
          '<p>The date on the rest of this page has not caught up yet. The event is ' +
            NEW_DATE + ' at ' + VENUE + '.</p>' +
          '<p><b>If you already have a ticket</b>, it carries over to the new date. ' +
            'There is nothing to re-book and nothing more to pay.</p>' +
          '<p><b>If the new date does not work for you</b>, email ' +
            '<a href="mailto:' + REFUND_TO + '?subject=Love%20Racket%20refund%20request">' +
            REFUND_TO + '</a> with your full name and the email address you bought with, ' +
            'and the team will verify it and process your refund.</p>' +
        '</div>' +
      '</div>' +
    '</div>';

  /* Inserted as the first thing in the body so it sits above the nav rather
     than underneath it, whatever the page's own stacking looks like. */
  function mount() {
    document.body.insertBefore(bar, document.body.firstChild);

    var more = bar.querySelector('.lrmv-more');
    var panel = bar.querySelector('.lrmv-d');
    more.addEventListener('click', function () {
      var open = panel.classList.toggle('open');
      more.setAttribute('aria-expanded', open ? 'true' : 'false');
      more.textContent = open ? 'Close' : 'What this means';
      if (open) track('MovedBannerExpand');
    });

    bar.querySelector('.lrmv-x').addEventListener('click', function () {
      ls(KEY, String(Date.now()));
      track('MovedBannerDismiss');
      bar.parentNode.removeChild(bar);
    });

    bar.querySelector('.lrmv-d a').addEventListener('click', function () {
      track('RefundClick');
    });

    track('MovedBannerShow');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
