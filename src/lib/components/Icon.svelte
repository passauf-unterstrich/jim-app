<script lang="ts" module>
	// Solid glyphs on a 24 px grid. Deliberately filled, never thin outlines.
	const PATHS = {
		today:
			'M12 2.5c.6 3.2 5.5 5.6 5.5 11a5.5 5.5 0 0 1-11 0c0-3 1.6-4.8 3-6 .2 1.8 1 3 2.2 3.4-.4-3 .3-5.8.3-8.4z',
		plan: 'M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2zM5 10v9h14v-9z',
		dumbbell: 'M1.5 10h2V7.5h3.5v9H3.5V14h-2zM22.5 10h-2V7.5H17v9h3.5V14h2zM8 10.5h8v3H8z',
		chart: 'M3 13h4.5v8H3zM9.75 8h4.5v13h-4.5zM16.5 3H21v18h-4.5z',
		person: 'M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM2.5 22a9.5 9.5 0 0 1 19 0z',
		play: 'M7 3.5v17l14-8.5z',
		pause: 'M6 4h4.5v16H6zM13.5 4H18v16h-4.5z',
		check: 'M9.5 15.8 4.6 10.9 2.5 13l7 7L21.5 8l-2.1-2.1z',
		plus: 'M10.5 4h3v6.5H20v3h-6.5V20h-3v-6.5H4v-3h6.5z',
		minus: 'M4 10.5h16v3H4z',
		close: 'M6.1 4 12 9.9 17.9 4 20 6.1 14.1 12l5.9 5.9-2.1 2.1-5.9-5.9L6.1 20 4 17.9 9.9 12 4 6.1z',
		chevron: 'M8.3 5.6 10.4 3.5 18.9 12l-8.5 8.5-2.1-2.1 6.4-6.4z',
		back: 'M15.7 5.6 13.6 3.5 5.1 12l8.5 8.5 2.1-2.1L9.3 12z',
		next: 'M4 4l11 8-11 8zM16.5 4h3v16h-3z',
		undo: 'M9 4 2.5 9.5 9 15v-3.6c4.8 0 8 1.4 10.5 5.6C19 11 15.5 7.6 9 7.2z',
		info: 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-1.5 8v7.5h3V10zm0-4.5v3h3v-3z',
		sun: 'M12 6.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zM10.75 0.5h2.5v3.5h-2.5zM10.75 20h2.5v3.5h-2.5zM0.5 10.75H4v2.5H0.5zM20 10.75h3.5v2.5H20z',
		moon: 'M14.5 2A10 10 0 1 0 22 16.5 8 8 0 0 1 14.5 2z',
		plane:
			'M21.5 16v-2.2L13.5 9V3.7a1.5 1.5 0 0 0-3 0V9l-8 4.8V16l8-2.4v5L8.5 20v1.8l3.5-1 3.5 1V20l-2-1.4v-5z',
		dice: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 3.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-4 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-4 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
		link: 'M8 7h3v2H8a3 3 0 0 0 0 6h3v2H8A5 5 0 0 1 8 7zm5 0h3a5 5 0 0 1 0 10h-3v-2h3a3 3 0 0 0 0-6h-3zm-5 4h8v2H8z',
		up: 'M12 4 4.5 11.5l2.1 2.1 3.9-3.9V20h3V9.7l3.9 3.9 2.1-2.1z',
		down: 'M12 20l7.5-7.5-2.1-2.1-3.9 3.9V4h-3v10.3l-3.9-3.9-2.1 2.1z',
		trash: 'M9 3h6l1 2h4v2H4V5h4zM5.5 9h13l-1 11a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2z',
		sound:
			'M3 9h4l5-4.5v15L7 15H3zM15 8.2a5 5 0 0 1 0 7.6l-1.6-1.6a2.8 2.8 0 0 0 0-4.4zM17.8 5.4a9 9 0 0 1 0 13.2l-1.6-1.6a6.8 6.8 0 0 0 0-10z'
	} as const;
	export type IconName = keyof typeof PATHS;
</script>

<script lang="ts">
	let { name, size = 22 }: { name: IconName; size?: number } = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="currentColor"
	fill-rule="evenodd"
	aria-hidden="true"
>
	<path d={PATHS[name]} />
</svg>
