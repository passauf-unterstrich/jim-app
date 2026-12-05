// Short tones so you can train without looking at the screen.
let ctx: AudioContext | null = null;

/** Call from a tap once; browsers only allow sound after a user gesture. */
export function unlockSound() {
	try {
		ctx ??= new AudioContext();
		if (ctx.state === 'suspended') void ctx.resume();
	} catch {
		ctx = null;
	}
}

function tone(freq: number, start: number, length: number, volume = 0.25) {
	if (!ctx) return;
	const osc = ctx.createOscillator();
	const gain = ctx.createGain();
	const t = ctx.currentTime + start;
	osc.frequency.value = freq;
	gain.gain.setValueAtTime(0.0001, t);
	gain.gain.exponentialRampToValueAtTime(volume, t + 0.01);
	gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
	osc.connect(gain).connect(ctx.destination);
	osc.start(t);
	osc.stop(t + length + 0.05);
}

/** Soft single tone: switch position or side. */
export const ding = () => (tone(660, 0, 0.35), navigator.vibrate?.(80));
/** Short tick for the last seconds of a countdown. */
export const tick = () => tone(880, 0, 0.12, 0.18);
/** Rising double tone: go. */
export const go = () => (tone(660, 0, 0.15), tone(990, 0.18, 0.35), navigator.vibrate?.([120, 60, 120]));
/** Three low tones: time is up. */
export const done = () => {
	for (let i = 0; i < 3; i++) tone(520, i * 0.3, 0.22);
	navigator.vibrate?.([200, 100, 200]);
};

// Keep the screen on while a workout or routine runs.
let lock: WakeLockSentinel | null = null;
export async function keepAwake(on: boolean) {
	try {
		if (on && !lock) lock = await navigator.wakeLock?.request('screen');
		if (!on && lock) {
			await lock.release();
			lock = null;
		}
	} catch {
		lock = null;
	}
}
