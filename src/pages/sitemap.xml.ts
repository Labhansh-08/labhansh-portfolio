import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { siteMetadata } from '../data/site';

export const prerender = true;

export const GET: APIRoute = async () => {
	const projects = await getCollection('projects');
	const urls = [
		`<url><loc>${siteMetadata.url}</loc></url>`,
		...projects.map(
			(project) =>
				`<url><loc>${new URL(`projects/${project.id}/`, siteMetadata.url).href}</loc></url>`,
		),
	].join('\n\t');
	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
	${urls}
</urlset>`;

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
		},
	});
};
