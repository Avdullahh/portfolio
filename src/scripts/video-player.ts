/** Shared playback for the home language switch and the case-study Tabs. */
export function enhanceVideoPlayers() {
  document.querySelectorAll<HTMLElement>('[data-video-player]').forEach((root) => {
    const videos = Array.from(root.querySelectorAll<HTMLVideoElement>('video[data-recording]'));
    const toggle = root.querySelector<HTMLButtonElement>('[data-video-toggle]');
    if (!toggle || !videos.length) return;

    const visibleVideo = () => videos.find((video) => !video.closest('[hidden]'));
    let active = visibleVideo();
    let wantsToPlay = false;
    let request = 0;
    const syncButton = () => {
      const playing = !!active && !active.paused && !active.ended;
      toggle.setAttribute('aria-label', (playing ? toggle.dataset.pauseLabel : toggle.dataset.playLabel) ?? '');
      toggle.toggleAttribute('data-playing', playing);
    };
    const pause = () => {
      request++;
      wantsToPlay = false;
      videos.forEach((video) => video.pause());
      syncButton();
    };
    const play = async () => {
      const video = active;
      if (!video) return;
      const currentRequest = ++request;
      wantsToPlay = true;
      try {
        await video.play();
      } catch {
        // Rejected/aborted playback must leave the control usable for another try.
        if (currentRequest === request) wantsToPlay = false;
      }
      syncButton();
    };
    const selectVideo = () => {
      const next = visibleVideo();
      if (next === active) return;
      const resume = wantsToPlay || (!!active && !active.paused);
      pause();
      active = next;
      if (resume && active) void play();
      else syncButton();
    };

    toggle.addEventListener('click', () => {
      if (wantsToPlay || (active && !active.paused)) pause();
      else void play();
    });

    const switches = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-video-select]'));
    switches.forEach((button) => button.addEventListener('click', () => {
      switches.forEach((item) => {
        const selected = item === button;
        item.setAttribute('aria-pressed', String(selected));
        const panel = document.getElementById(item.getAttribute('aria-controls') ?? '');
        if (panel) panel.hidden = !selected;
      });
      selectVideo();
    }));
    root.addEventListener('tabs:change', selectVideo);
    document.addEventListener('work:change', selectVideo);

    // Explicit play is allowed with reduced motion. Never start automatically;
    // switching the system preference to reduce also stops an existing recording.
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduced.addEventListener('change', () => { if (reduced.matches) pause(); });
    videos.forEach((video) => {
      video.addEventListener('play', () => {
        if (video !== active || video.closest('[hidden]')) video.pause();
        syncButton();
      });
      video.addEventListener('pause', syncButton);
      video.addEventListener('ended', syncButton);
      video.addEventListener('error', () => { if (video === active) pause(); });
      video.controls = false;
    });
    root.querySelectorAll<HTMLElement>('[data-video-switch]').forEach((group) => { group.hidden = false; });
    toggle.hidden = false;
    syncButton();
  });
}
