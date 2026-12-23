import { error } from '@sveltejs/kit';
import { caseStudies } from '#lib/data/case-studies.js';
import { services } from '#lib/data/services.js';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => {
	return services.map((service) => ({ slug: service.slug }));
};

export const load: PageServerLoad = async ({ params }) => {
	const service = services.find((item) => item.slug === params.slug);

	if (!service) {
		throw error(404, 'Service not found');
	}

	const relatedCaseStudies = service.relatedCaseStudySlugs
		.map((slug) => caseStudies.find((study) => study.slug === slug))
		.filter((study): study is (typeof caseStudies)[number] => Boolean(study));

	const otherServices = services.filter((item) => item.slug !== service.slug);

	return {
		service,
		relatedCaseStudies,
		otherServices
	};
};
