import { FiBook, FiHeart, FiWind, FiHeadphones, FiSun, FiEdit3 } from "react-icons/fi";
import type { AppData } from "../types/app";
import {
	RiInstagramFill,
	RiTiktokFill,
	RiTwitterXFill,
} from "react-icons/ri";

export const appData: AppData = {
	title: "HolieMood",
	headline: "Bible verses for how you feel",
	description: "Find Scripture for anxiety, stress and hard days, then listen, reflect and breathe with guided breathwork and audio Bible.",
	logo: {
		type: "image",
		src: "/gradientText.png",
	},
	screenshots: {
		iphone: [
			"screenshots/v3/01-scripture-for-your-mood.webp",
			"screenshots/v3/02-mood-check-in.webp",
			"screenshots/v3/03-guided-breath-prayer.webp",
			"screenshots/v3/04-daily-scripture.webp",
			"screenshots/v3/05-read-and-listen.webp",
			"screenshots/v3/06-bible-study.webp",
			"screenshots/v3/07-prayer-journal.webp",
		],
		ipad: [
			"screenshots/ipad/ipad11home.png",
			"screenshots/ipad/GuidanceIpad.png",
			"screenshots/ipad/JourneyIpad.png",
			"screenshots/ipad/FavIpad.png",
			"screenshots/ipad/AiIpad.png"
			// ...more iPad screenshots
		],
	},
	features: [
		{
			title: "Scripture for how you feel",
			description: "Name what you're feeling in a short, guided check-in and get verses for anxiety, stress or a hard day in KJV, WEB, ASV or BSB.",
			icon: FiHeart,
		},
		{
			title: "Guided breath prayer",
			description: "Slow down with a breathing cue and a short prayer, designed to help you settle and be still before God.",
			icon: FiWind,
		},
		{
			title: "Start the day with Scripture",
			description: "A new Today tab gives you a verse to start with, plus a simple plan for your check-in and breath prayer.",
			icon: FiSun,
		},
		{
			title: "Read or listen",
			description: "Read the Bible in the translation you prefer, or listen to the chapter with audio.",
			icon: FiHeadphones,
		},
		{
			title: "Understand any verse",
			description: "Get the context behind a verse so you know what it meant, then reflect on what it means for you.",
			icon: FiBook,
		},
		{
			title: "Write out your prayers",
			description: "Keep a private prayer journal alongside the verses that speak to you.",
			icon: FiEdit3,
		},
	],
	faqs: [
		{
			question: "Which Bible translations does HolieMood use?",
			answer: "HolieMood now features the Berean Standard Bible (BSB) with full audio support! We also offer King James Version (KJV), World English Bible (WEB), and American Standard Version (ASV). You can easily switch between translations based on your preference.",
		},
		{
			question: "What's coming in Version 3.0?",
            answer: "Version 3.0 is coming soon with a fresh new look, a Today tab with a daily verse and plan, a guided check-in for how you feel, breath prayers, a Bible study view that explains the context of a verse, and a prayer journal. We'll announce it here when it's ready.",
		},
		{
			question: "How can I suggest new features or improvements for HolieMood?",
            answer: "I value your input! You can submit your feature requests and suggestions through my dedicated feedback portal. I regularly review all feedback to make HolieMood better for the community.",
            link: {
							url: "https://insigh.to/b/holiemood-feature-request",
							text: "Submit feature request"
					}
		},
		{
			question: "Is HolieMood free to use?",
			answer: "The core features of HolieMood are completely free! This includes emotional scripture matching, verse saving, mood tracking, and the new breathwork tools. For the AI-powered biblical insights feature, you get a limited number of free messages per day.",
		},
	],
	storeLinks: {
		apple: "https://apps.apple.com/us/app/holiemood/id6744375696",
		google: "https://play.google.com/store/apps/details?id=com.jesseawuah.readmeapp",
	},
	socialLinks: [
		{
			url: "https://www.instagram.com/holiemood?igsh=Yzd1NnF4ZGh0aWd1&utm_source=qr",
			icon: RiInstagramFill,
			label: "Instagram",
		},
		{
			url: "https://www.tiktok.com/@holiemood",
			icon: RiTiktokFill,
			label: "TikTok",
		},
		{
			url: "https://x.com/awuah_jesse",
			icon: RiTwitterXFill,
			label: "Twitter",
		},
	],
};
