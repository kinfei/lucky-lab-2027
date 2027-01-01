// Web Audio gain also supports iOS browsers where HTMLMediaElement.volume
// may be ignored. Keep the narrator on its own clean audio element.
export function createMusicMixer(music) {
  const NORMAL = 0.65, DUCKED = 0.035;
  let target = NORMAL, context = null, gain = null, frame = null;
  music.volume = NORMAL;
  function activate() {
    if (!context) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        try {
          context = new AudioContext();
          gain = context.createGain();
          gain.gain.value = target;
          const source = context.createMediaElementSource(music);
          source.connect(gain);
          gain.connect(context.destination);
          if (frame !== null) cancelAnimationFrame(frame);
          music.volume = 1;
        } catch {
          context = null;
          gain = null;
        }
      }
    }
    if (context?.state === "suspended" || context?.state === "interrupted") {
      // Invoked from the same user gesture as music.play().
      context.resume().catch(() => {});
    }
  }
  function setDucked(ducked) {
    const next = ducked ? DUCKED : NORMAL;
    if (next === target) return;
    target = next;
    const duration = ducked ? 0.10 : 0.48;
    if (gain && context) {
      const now = context.currentTime, level = gain.gain;
      if (typeof level.cancelAndHoldAtTime === "function") {
        level.cancelAndHoldAtTime(now);
      } else {
        level.cancelScheduledValues(now);
        level.setValueAtTime(level.value, now);
      }
      level.linearRampToValueAtTime(target, now + duration);
      return;
    }
    if (frame !== null) cancelAnimationFrame(frame);
    const start = performance.now(), from = music.volume;
    const tick = (time) => {
      const t = Math.min(1, Math.max(0, (time-start)/(duration*1000)));
      music.volume = from + (target-from)*t;
      frame = t < 1 ? requestAnimationFrame(tick) : null;
    };
    frame = requestAnimationFrame(tick);
  }
  return { activate, setDucked };
}
