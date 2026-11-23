const retry_budget = 3;
const gesture_events = ["pointerdown", "touchend", "keydown"] as const;
const media_events = ["canplay", "loadeddata", "pause"] as const;

const prepare = (video: HTMLVideoElement) => {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute("webkit-playsinline", "");
  video.autoplay = true;
};

export const keep_playing = (video: HTMLVideoElement) => {
  let retries_left = retry_budget;

  const unlock = () => {
    disarm_unlock();
    retries_left = retry_budget;
    prepare(video);
    video.play().catch(answer_refusal);
  };

  const arm_unlock = () => {
    for (const name of gesture_events) {
      document.addEventListener(name, unlock, { capture: true, passive: true });
    }
  };

  const disarm_unlock = () => {
    for (const name of gesture_events) {
      document.removeEventListener(name, unlock, { capture: true });
    }
  };

  const answer_refusal = (error: unknown) => {
    const name = error instanceof DOMException ? error.name : "unknown";
    if (name === "AbortError") return;
    if (name === "NotAllowedError") return arm_unlock();
    console.error(`background_video: play() failed, ${name}`, error);
  };

  const attempt = () => {
    if (document.visibilityState === "hidden") return;
    prepare(video);
    video.play().catch(answer_refusal);
  };

  const retry = () => {
    if (!video.paused || retries_left === 0) return;
    retries_left -= 1;
    attempt();
  };

  const resume = () => {
    retries_left = retry_budget;
    attempt();
  };

  const confirm_playing = () => {
    retries_left = retry_budget;
    disarm_unlock();
  };

  for (const name of media_events) video.addEventListener(name, retry);
  video.addEventListener("playing", confirm_playing);
  document.addEventListener("visibilitychange", resume);
  window.addEventListener("pageshow", resume);
  attempt();

  return () => {
    for (const name of media_events) video.removeEventListener(name, retry);
    video.removeEventListener("playing", confirm_playing);
    document.removeEventListener("visibilitychange", resume);
    window.removeEventListener("pageshow", resume);
    disarm_unlock();
  };
};
