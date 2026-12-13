<script lang="ts">
	// Countdown for timed sets. Play/pause, back to start, skip 5 s either way.
	// At zero: a tone, and the set is marked done.
	import { untrack } from 'svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { t } from '#lib/i18n.svelte.ts';
	import { done as doneTone, go, tick, unlockSound } from '#lib/sound.ts';

	let { seconds, onfinish }: { seconds: number; onfinish: () => void } = $props();

	let left = $state(0);
	let running = $state(false);
	let endsAt = 0;
	let timer: ReturnType<typeof setInterval> | undefined;
	let lastBeep = -1;

	// A new target (other set or changed seconds) resets a stopped clock.
	// Pausing must not reset, so only `seconds` is tracked here.
	$effect(() => {
		const s = seconds;
		untrack(() => {
			if (!running) left = s;
		});
	});

	function frame() {
		left = Math.max(0, (endsAt - performance.now()) / 1000);
		const whole = Math.ceil(left);
		if (whole <= 3 && whole > 0 && whole !== lastBeep) {
			lastBeep = whole;
			tick();
		}
		if (left <= 0) {
			stop();
			doneTone();
			onfinish();
			left = seconds;
		}
	}

	// An interval (not animation frames) keeps counting when the tab is in the
	// background; the time itself always comes from the clock, so it never drifts.
	function stop() {
		running = false;
		clearInterval(timer);
		timer = undefined;
	}

	function toggle() {
		unlockSound();
		if (running) {
			frame();
			stop();
			return;
		}
		if (left <= 0) left = seconds;
		endsAt = performance.now() + left * 1000;
		running = true;
		lastBeep = -1;
		go();
		timer = setInterval(frame, 200);
	}

	function reset() {
		stop();
		left = seconds;
	}

	function skip(by: number) {
		left = Math.max(0, Math.min(seconds * 3, left + by));
		if (running) endsAt = performance.now() + left * 1000;
	}

	$effect(() => () => clearInterval(timer));

	const clock = (s: number) => {
		const t = Math.ceil(s);
		return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
	};
	const progress = $derived(seconds ? 1 - left / seconds : 0);
</script>

<div class="timer">
	<div class="bar"><span style="width:{Math.min(100, Math.max(0, progress * 100))}%"></span></div>
	<div class="row">
		<button class="icon-btn" onclick={reset} aria-label={t('Zurück auf Anfang', 'Reset')}>
			<Icon name="undo" size={20} />
		</button>
		<button class="skip" onclick={() => skip(-5)} aria-label={t('5 Sekunden zurück', 'Back 5 seconds')}>
			−5
		</button>
		<span class="time num" class:running>{clock(left)}</span>
		<button class="skip" onclick={() => skip(5)} aria-label={t('5 Sekunden vor', 'Forward 5 seconds')}>
			+5
		</button>
		<button class="play" onclick={toggle} aria-label={running ? 'Pause' : 'Start'}>
			<Icon name={running ? 'pause' : 'play'} size={22} />
		</button>
	</div>
</div>

<style>
	.timer {
		display: grid;
		gap: 10px;
		padding: 6px 0 10px;
	}
	.bar {
		height: 2px;
		background: var(--line);
		border-radius: 1px;
		overflow: hidden;
	}
	.bar span {
		display: block;
		height: 100%;
		background: var(--text);
	}
	.row {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.time {
		font-size: 34px;
		font-weight: 300;
		letter-spacing: -0.02em;
		color: var(--muted);
	}
	.time.running {
		color: var(--text);
	}
	.skip {
		width: 44px;
		height: 36px;
		border-radius: 10px;
		font-size: 15px;
		color: var(--muted);
	}
	.skip:active {
		background: var(--fill);
	}
	.play {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		background: var(--text);
		color: var(--bg);
		display: grid;
		place-items: center;
	}
</style>
