import type { Picture } from 'vite-imagetools';
import bookAMeetingTimeThumbnail from '../../images/bookameetingtime-screenshots/homepage.png?w=320;480;640;800;960;1200&enhanced';
import whenToBuildACustomToolThumbnail from '../../images/when-to-build-a-custom-tool.jpg?w=320;480;640;800;960;1200&enhanced';
import appAfterLaunchCostsThumbnail from '../../images/app-after-launch-costs.jpg?w=320;480;640;800;960;1200&enhanced';
import whatToDoInSaltLakeThumbnail from '../../images/whattodoinsaltlake-screenshots/homepage.png?w=320;480;640;800;960;1200&enhanced';
import officeLunchThumbnail from '../../images/officelunch-screenshots/homepage-hero.png?w=320;480;640;800;960;1200&enhanced';
import jobListingThumbnail from '../../images/joblisting-app-screenshots/homepage.jpg?w=320;480;640;800;960;1200&enhanced';
import ecfThumbnail from '../../images/easycustomerfeedback-screenshots/homepage-hero.jpg?w=320;480;640;800;960;1200&enhanced';
import aiThumbnail from '../../images/rapid-iteration-with-ai.jpg?w=320;480;640;800;960;1200&enhanced';
import productionThumbnail from '../../images/ai-builder-to-production.jpg?w=320;480;640;800;960;1200&enhanced';
import howWeWorkThumbnail from '../../images/how-we-work-with-you.jpg?w=320;480;640;800;960;1200&enhanced';

export type BlogPost = {
	title: string;
	slug: string;
	description: string;
	publishedAt: `${number}-${number}-${number}`;
	thumbnail: Picture;
};

const blogPostDateFormatter = new Intl.DateTimeFormat('en-US', {
	day: 'numeric',
	month: 'long',
	timeZone: 'UTC',
	year: 'numeric'
});

export const formatBlogPostDate = (publishedAt: BlogPost['publishedAt']) =>
	blogPostDateFormatter.format(new Date(`${publishedAt}T00:00:00Z`));

export const blogPosts = [
	{
		title: 'Introducing Book a Meeting Time',
		slug: 'introducing-book-a-meeting-time',
		description:
			'Book a Meeting Time gives you one booking link backed by your Google, Microsoft, and Apple calendars, with Zoom, Google Meet, or Teams built in.',
		publishedAt: '2026-12-29',
		thumbnail: bookAMeetingTimeThumbnail
	},
	{
		title: 'When to stop duct-taping spreadsheets and build a custom tool',
		slug: 'when-to-build-a-custom-tool',
		description:
			'How to tell when spreadsheets, forms, and chat threads are slowing your team down, when to keep them, and how to scope a small custom tool that fits.',
		publishedAt: '2026-12-22',
		thumbnail: whenToBuildACustomToolThumbnail
	},
	{
		title: 'What does a custom app cost after launch?',
		slug: 'app-after-launch-costs',
		description:
			'A practical way to budget for hosting, third-party services, maintenance, support, and new features after your custom app goes live.',
		publishedAt: '2026-10-25',
		thumbnail: appAfterLaunchCostsThumbnail
	},
	{
		title: 'From Lovable to a production app you can trust',
		slug: 'ai-builder-to-production',
		description:
			'Move your Lovable, Bolt.new, Replit, v0, or Base44 app toward production with practical checks for security, reliability, and scale.',
		publishedAt: '2026-10-07',
		thumbnail: productionThumbnail
	},
	{
		title: 'Introducing What To Do In Salt Lake',
		slug: 'introducing-whattodoinsaltlake',
		description:
			'What To Do In Salt Lake is a two-week agenda of concerts, markets, shows, and meetups around Salt Lake, built to answer one question fast.',
		publishedAt: '2026-09-24',
		thumbnail: whatToDoInSaltLakeThumbnail
	},
	{
		title: 'Introducing Office Lunch App',
		slug: 'introducing-officelunch',
		description:
			'Office Lunch App replaces lunch-day chat threads with one place to opt in, vote on restaurants, save orders, and automate recurring choices.',
		publishedAt: '2026-05-02',
		thumbnail: officeLunchThumbnail
	},
	{
		title: 'Introducing JobListing.app',
		slug: 'introducing-joblisting',
		description:
			'JobListing gives growing teams a branded careers page and a focused way to collect applications, manage candidates, and schedule interviews.',
		publishedAt: '2026-03-25',
		thumbnail: jobListingThumbnail
	},
	{
		title: 'Introducing EasyCustomerFeedback',
		slug: 'introducing-easy-customer-feedback',
		description:
			'EasyCustomerFeedback puts an embeddable feedback form, a shared inbox, and integrations with Linear, GitHub Issues, and Basecamp in one service.',
		publishedAt: '2026-03-09',
		thumbnail: ecfThumbnail
	},
	{
		title: 'Rapid product iteration with AI',
		slug: 'ai-product-iteration',
		description:
			'How we build working prototypes in isolated sandboxes so clients can test an idea and learn from it before committing to a full build.',
		publishedAt: '2026-02-06',
		thumbnail: aiThumbnail
	},
	{
		title: 'How we work with you on projects',
		slug: 'how-we-work-with-you',
		description:
			'How we start projects, keep decisions in Basecamp, use focused weekly calls, and solve problems in writing before scheduling another meeting.',
		publishedAt: '2026-02-04',
		thumbnail: howWeWorkThumbnail
	}
] satisfies [BlogPost, ...BlogPost[]];
