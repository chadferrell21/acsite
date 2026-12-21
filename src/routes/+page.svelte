<script>
	import { lang, pickFactory } from '$lib/i18n.js';
	import { parks } from '$lib/data/parks.js';
	import { listings, photoSmall, photoLarge } from '$lib/data/listings.js';
	import Share from '$lib/Share.svelte';
	let t = $derived(pickFactory($lang));
	// Homes that have photos lead; the rest keep their listed order.
	const featured = [
		...listings.filter((h) => !h.rented && h.photos.length),
		...listings.filter((h) => !h.rented && !h.photos.length)
	].slice(0, 3);
</script>

<svelte:head>
	<title>Mobile Homes for Rent in Gaston County, NC — AC Investment Properties</title>
	<meta
		name="description"
		content="Homes for rent in four communities near Belmont and Gastonia, NC. See current rentals and apply online."
	/>
</svelte:head>
<Share
	path="/"
	title="Mobile Homes for Rent in Gaston County, NC"
	description="Homes for rent in four communities near Belmont and Gastonia, NC. See current rentals and apply online."
	image={featured[0]?.photos.length ? photoLarge(featured[0].photos[0]) : '/ac-logo.png'}
/>

<section class="hero">
	<div class="wrap herogrid">
		<div>
			<p class="eyebrow">Gaston County, North Carolina</p>
			<h1>
				{t('Homes for rent in Gaston County.',
					'Casas en renta en el condado de Gaston.')}
			</h1>
			<p class="lede">
				{t('Four welcoming communities near Belmont and Gastonia. See current rentals and apply online.',
					'Cuatro comunidades acogedoras cerca de Belmont y Gastonia. Vea las rentas disponibles y solicite en línea.')}
			</p>
			<p>
				<a class="btn" href="/homes">{t('See available homes', 'Ver casas disponibles')}</a>
				<a class="btn gold" href="/apply" style="margin-left:0.55rem">{t('Apply', 'Solicitar')}</a>
			</p>
		</div>
		<img class="herologo" src="/ac-logo.png" alt="AC Investment Properties" />
	</div>

</section>

<section>
	<div class="wrap">
		<h2 class="board">{t('Available now', 'Disponibles ahora')}</h2>
		<div class="grid">
			{#each featured as h}
				<a class="card listing" href={h.photos.length ? '/homes/' + h.id : '/homes'}>
					{#if h.photos.length}
						<span class="cover">
							<img src={photoSmall(h.photos[0])} loading="lazy"
								alt={h.photos[0][$lang] ?? h.photos[0].en} />
						</span>
					{/if}
					<strong>{h.title[$lang] ?? h.title.en}</strong>
					<p>
						{#if h.beds}{h.beds} {t('bed', 'hab')} · {h.baths} {t('bath', 'baños')} · {/if}
						{h.price || (h.terms[$lang] ?? h.terms.en)}
					</p>
				</a>
			{/each}
		</div>
	</div>
</section>

<section>
	<div class="wrap">
		<h2 class="board">{t('Our communities', 'Nuestras comunidades')}</h2>
		<div class="grid">
			{#each parks as p}
				<a class="card" href={'/parks/' + p.slug}>
					<strong>{p.name}</strong>
					<p class="eyebrow">{p.town}</p>
					<p>{p.blurb[$lang] ?? p.blurb.en}</p>
				</a>
			{/each}
		</div>
	</div>
</section>

<style>
	.hero { position: relative; background: linear-gradient(175deg, var(--sky) 0%, var(--paper) 90%); padding: 3.2rem 0 0; overflow: hidden; }
	.herogrid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.5rem;
		padding-bottom: 1.4rem;
	}
	.herologo {
		width: 100%;
		max-width: 60rem;
		height: auto;
		display: block;
		margin: 0.5rem auto -1rem;
	}
	.listing, .card { text-decoration: none; color: inherit; display: block; }
	.cover {
		display: block;
		margin: -1.15rem -1.25rem 0.9rem;
		border-radius: 0.9rem 0.9rem 0 0;
		overflow: hidden;
		aspect-ratio: 4 / 3;
		background: var(--sky);
	}
	.cover img { width: 100%; height: 100%; object-fit: cover; display: block; }
</style>
