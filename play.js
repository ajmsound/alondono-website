// On the real site a click opens the player in the list. Without this script the links open YouTube or SoundCloud.
if (/(^|\.)alondono\.com$/.test(location.hostname)) document.querySelector('main').addEventListener('click', ev => {
  const a = ev.target.closest('.list a');
  if (!a || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
  const yt = a.href.match(/youtube\.com\/watch\?v=([\w-]+)/), sc = a.href.includes('w.soundcloud.com');
  if (!yt && !sc) return;
  ev.preventDefault();
  const was = a.parentNode.querySelector('iframe');
  document.querySelectorAll('.list iframe').forEach(f => f.remove());
  if (was) return;
  const f = document.createElement('iframe');
  f.src = yt ? 'https://www.youtube-nocookie.com/embed/' + yt[1] + '?autoplay=1' : a.href + '&auto_play=true';
  f.title = a.querySelector('span').textContent;
  f.allow = 'autoplay; fullscreen';
  f.className = yt ? 'yt' : 'sc';
  a.after(f);
});
