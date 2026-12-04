<script>
	import favicon from "#lib/assets/favicon.svg";
	import Nav from "../components/Nav.svelte";

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
<Nav />
{@render children()}
