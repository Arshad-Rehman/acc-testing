/* Live video feed for podcast.html, powered by the YouTube Data API v3.
   Merges uploads from the @acappellaconsultants and @sonalidutta_leads
   channels into one feed, newest first. YOUTUBE_API_KEY below should be
   restricted (HTTP referrers + YouTube Data API v3 only) to this site's
   domain in Google Cloud Console. Until a real key is set, this script does
   nothing and the page shows the hand-picked videos already in the HTML as
   a static fallback. */
(function () {
  var YOUTUBE_API_KEY = 'AIzaSyDysnoykPJGJQrDbHxKi07mX-uoXfhaW4A';
  var UPLOADS_PLAYLIST_IDS = [
    'UUXMXO4udVaggqcdomnhvFbg', // @acappellaconsultants uploads
    'UUWsuhiOZVzDbMWg35udPYWA'  // @sonalidutta_leads uploads
  ];
  var MAX_RESULTS_PER_PLAYLIST = 50; // YouTube API max per request; both channels are well under this
  var CACHE_KEY = 'ac_yt_feed_v2';
  var CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

  if (!YOUTUBE_API_KEY) return;

  var featuredSection = document.querySelector('[data-yt-featured]');
  var gridEl = document.querySelector('[data-yt-grid]');
  var filtersEl = document.querySelector('[data-ep-filters]');
  if (!featuredSection || !gridEl) return;

  function playIcon() {
    return '<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5l11 6.5-11 6.5z" fill="#12292B"></path></svg></span>';
  }

  function truncate(text, max) {
    text = (text || '').split('\n')[0];
    return text.length > max ? text.slice(0, max - 1).trim() + '…' : text;
  }

  function categoryFor(title, description) {
    var text = (title + ' ' + description).toLowerCase();
    if (text.indexOf('#acappellapodcast') !== -1 || text.indexOf('podcast') !== -1) return { key: 'podcast', label: 'Podcast' };
    if (text.indexOf('leadership') !== -1) return { key: 'leadership', label: 'Leadership' };
    if (text.indexOf('women') !== -1) return { key: 'women', label: 'Women at work' };
    if (text.indexOf('team') !== -1 || text.indexOf('circle') !== -1 || text.indexOf('symphony') !== -1) return { key: 'team', label: 'Team Building' };
    return { key: 'video', label: 'Video' };
  }

  function renderFeatured(item) {
    var cat = categoryFor(item.title, item.description);
    featuredSection.innerHTML =
      '<a class="vh" data-yt-id="' + item.videoId + '" href="https://www.youtube.com/watch?v=' + item.videoId + '" target="_blank" rel="nofollow" style="position:relative;display:block;border-radius:22px;overflow:hidden">' +
        '<span class="v16" style="border-radius:22px;height:100%;min-height:100%">' +
          '<img class="full" src="' + item.thumb + '" alt="">' + playIcon() +
        '</span>' +
        '<span style="position:absolute;left:16px;top:16px;z-index:2;display:inline-flex;align-items:center;gap:8px;height:32px;padding:0 12px;border-radius:999px;background:rgba(255,255,255,.92);font-size:12.5px;font-weight:600"><span style="width:7px;height:7px;border-radius:50%;background:#D93B3B;box-shadow:0 0 0 4px rgba(217,59,59,.2)"></span>Latest video</span>' +
      '</a>' +
      '<div style="padding:32px 32px 28px;display:flex;flex-direction:column;gap:18px">' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px"><span class="chip">' + cat.label + '</span></div>' +
        '<h2 class="pp" style="margin:0;font-size:34px;font-weight:600;line-height:1.12;letter-spacing:-.03em">' + item.title + '</h2>' +
        '<p class="tx">' + truncate(item.description, 160) + '</p>' +
        '<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:auto"><a class="btn bd" href="https://www.youtube.com/watch?v=' + item.videoId + '" target="_blank" rel="nofollow">Watch on YouTube <span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></a></div>' +
      '</div>';
  }

  function renderGrid(items) {
    var counts = {};
    var cards = items.map(function (item) {
      var cat = categoryFor(item.title, item.description);
      counts[cat.key] = (counts[cat.key] || 0) + 1;
      return '<a class="ep vh" data-ep-cat="' + cat.key + '" data-yt-id="' + item.videoId + '" href="https://www.youtube.com/watch?v=' + item.videoId + '" target="_blank" rel="nofollow">' +
        '<span class="v16"><img class="bgb" src="' + item.thumb + '" alt=""><img class="fg" src="' + item.thumb + '" alt="">' + playIcon() + '</span>' +
        '<span style="display:flex;flex-direction:column;gap:8px;padding:0 4px">' +
          '<span style="display:flex;align-items:center;gap:8px"><span class="chip">' + cat.label + '</span></span>' +
          '<h3 class="pp" style="margin:0;font-size:20px;font-weight:600;line-height:1.3">' + item.title + '</h3>' +
          '<span class="tx" style="font-size:14.5px">' + truncate(item.description, 110) + '</span>' +
        '</span>' +
      '</a>';
    });
    gridEl.innerHTML = cards.join('');

    if (filtersEl) {
      var total = items.length;
      var labels = { podcast: 'Podcast', leadership: 'Leadership', women: 'Women at work', team: 'Team Building', video: 'Video' };
      var html = '<button type="button" class="fb on" data-ep-filter="all" aria-pressed="true">All <span style="opacity:.6;font-size:13px">' + total + '</span></button>';
      Object.keys(counts).forEach(function (key) {
        html += '<button type="button" class="fb" data-ep-filter="' + key + '" aria-pressed="false">' + labels[key] + ' <span style="opacity:.6;font-size:13px">' + counts[key] + '</span></button>';
      });
      filtersEl.innerHTML = html;
      bindFilters();
    }
  }

  function bindFilters() {
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-ep-filter]'));
    var episodes = Array.prototype.slice.call(document.querySelectorAll('[data-ep-cat]'));
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-ep-filter');
        filterBtns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        episodes.forEach(function (ep) {
          var show = key === 'all' || ep.getAttribute('data-ep-cat') === key;
          ep.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  function render(items) {
    if (!items.length) return;
    renderFeatured(items[0]);
    renderGrid(items.slice(1));
  }

  function fromCache() {
    try {
      var raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
      return parsed.items;
    } catch (e) { return null; }
  }

  function toCache(items) {
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), items: items })); } catch (e) {}
  }

  var cached = fromCache();
  if (cached) { render(cached); return; }

  function fetchPlaylist(playlistId) {
    var url = 'https://www.googleapis.com/youtube/v3/playlistItems' +
      '?part=snippet&maxResults=' + MAX_RESULTS_PER_PLAYLIST +
      '&playlistId=' + playlistId +
      '&key=' + YOUTUBE_API_KEY;
    return fetch(url)
      .then(function (res) { return res.ok ? res.json() : Promise.reject(res.status); })
      .then(function (data) {
        return (data.items || [])
          .filter(function (it) { return it.snippet && it.snippet.resourceId && it.snippet.resourceId.videoId; })
          .map(function (it) {
            var sn = it.snippet;
            var thumbs = sn.thumbnails || {};
            var thumb = (thumbs.high || thumbs.medium || thumbs.default || {}).url || '';
            return {
              videoId: sn.resourceId.videoId,
              title: sn.title,
              description: sn.description,
              thumb: thumb,
              publishedAt: sn.publishedAt || ''
            };
          });
      })
      .catch(function () { return []; }); // one channel failing shouldn't block the other
  }

  Promise.all(UPLOADS_PLAYLIST_IDS.map(fetchPlaylist))
    .then(function (lists) {
      var seen = {};
      var items = [];
      lists.forEach(function (list) {
        list.forEach(function (item) {
          if (seen[item.videoId]) return;
          seen[item.videoId] = true;
          items.push(item);
        });
      });
      items.sort(function (a, b) { return (b.publishedAt || '').localeCompare(a.publishedAt || ''); });
      if (items.length) { toCache(items); render(items); }
    });
})();
