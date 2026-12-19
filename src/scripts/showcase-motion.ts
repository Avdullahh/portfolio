/** Only the visual copy waits for motion. Live DOM, focus and work:change are
 * updated synchronously so media cannot keep playing behind an outgoing panel. */
export function showcaseMotion(stage: HTMLElement, reduced: MediaQueryList) {
  let cancel = () => {};
  reduced.addEventListener('change', () => { if (reduced.matches) cancel(); });
  return (update: () => void) => {
    cancel();
    const outgoing = stage.querySelector<HTMLElement>('[data-showcase-item]:not([hidden])');
    const copy = !reduced.matches ? outgoing?.cloneNode(true) as HTMLElement | undefined : undefined;
    if (copy) {
      copy.removeAttribute('data-showcase-item');
      copy.classList.add('panel-copy');
      copy.inert = true;
      copy.setAttribute('aria-hidden', 'true');
      copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
      stage.append(copy);
    }
    update();
    const incoming = stage.querySelector<HTMLElement>('[data-showcase-item]:not([hidden])');
    if (!copy || !incoming || incoming === outgoing) { copy?.remove(); return; }

    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    let transition: ViewTransition | undefined;
    // Durations are tokens; read their computed values instead of duplicating.
    const styles = getComputedStyle(stage);
    const ms = (key: string) => {
      const value = styles.getPropertyValue(key).trim();
      return parseFloat(value) * (value.endsWith('ms') ? 1 : 1000);
    };
    const finish = () => {
      stopped = true;
      clearTimeout(timer);
      copy.remove();
      incoming.classList.remove('panel-pending', 'panel-enter', 'paper-settle');
      stage.style.removeProperty('view-transition-name');
      // (marks the transition as a showcase swap, so its root rules never touch page-to-page transitions)
      document.documentElement?.classList.remove('vt-showcase');
    };
    cancel = () => { transition?.skipTransition(); finish(); };
    incoming.classList.add('paper-settle');
    if (document.startViewTransition) {
      // update() stays synchronous; the old snapshot contains only the copy.
      incoming.classList.add('panel-pending');
      stage.style.viewTransitionName = 'showcase-panel';
      document.documentElement?.classList.add('vt-showcase');
      transition = document.startViewTransition(() => {
        copy.remove();
        incoming.classList.remove('panel-pending');
      });
      // skipTransition rejects ready even though finished resolves normally.
      // Rapid selections are expected cancellation, not an unhandled page error.
      void transition.ready.catch(() => { if (!stopped) finish(); });
      void transition.finished.catch(() => {}).then(() => {
        // Keep the paper class through its delayed settle after the crossfade.
        if (!stopped) timer = setTimeout(finish, ms('--delay-showcase-paper'));
      });
    } else {
      incoming.classList.add('panel-enter');
      copy.classList.add('panel-leave');
      timer = setTimeout(finish, ms('--dur-showcase') + ms('--delay-showcase-paper'));
    }
  };
}
