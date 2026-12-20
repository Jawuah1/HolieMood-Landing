import type { AppHeroProps } from "../../types/app";
import StoreButton from "../ui/StoreButton";

export default function AppHero({
	headline,
	title,
	description,
	storeLinks,
}: AppHeroProps) {
	return (
		<section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
			{/* Ambient Background Glow */}
			<div className="absolute inset-0 pointer-events-none">
				<div className="absolute top-20 right-[8%] w-[520px] h-[520px] bg-brand-primary/10 rounded-full blur-[110px] mix-blend-multiply animate-pulse" style={{ animationDuration: "4s" }} />
				<div className="absolute top-48 left-[10%] w-[420px] h-[420px] bg-brand-secondary/10 rounded-full blur-[90px] mix-blend-multiply animate-pulse" style={{ animationDuration: "6s", animationDelay: "1s" }} />
			</div>

			<div className="container mx-auto px-6 relative z-10">
				<div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
					{/* Copy */}
					<div className="text-center lg:text-left animate-fadeIn">
						<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white/70 shadow-sm mb-6">
							<span className="flex h-2 w-2 rounded-full bg-brand-primary animate-pulse"></span>
							<span className="text-sm font-semibold text-gray-600 tracking-wide uppercase">Version 3.0 · Coming soon</span>
						</div>

						<h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black tracking-tighter mb-6 leading-[1.05] text-balance">
							<span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-dark via-brand-primary to-brand-secondary">
								{headline ?? title}
							</span>
						</h1>

						<p className="text-lg md:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed font-medium">
							{description}
						</p>

						<div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-slideIn">
							<StoreButton
								store="apple"
								href={storeLinks?.apple || "https://apps.apple.com/us/app/holiemood/id6744375696"}
								label="Download on the"
								storeName="App Store"
							/>
							<StoreButton
								store="google"
								href={storeLinks?.google || "https://play.google.com/store/apps/details?id=com.jesseawuah.readmeapp"}
								label="Get it on"
								storeName="Google Play"
							/>
						</div>

						<p className="mt-6 text-sm font-medium text-gray-500">
							Free to download · KJV, BSB, WEB &amp; ASV · Audio Bible included
						</p>
					</div>

					{/* Phone mockup */}
					<div className="relative flex justify-center animate-fadeIn">
						<div className="absolute inset-0 m-auto h-3/4 w-3/4 rounded-full bg-brand-primary/20 blur-3xl" />
						<div className="relative overflow-hidden rounded-[2rem] border-[8px] border-white shadow-2xl animate-[float_6s_ease-in-out_infinite]">
							<img
								src="/screenshots/v3/02-mood-check-in.webp"
								alt="HolieMood version 3.0 mood check-in with four choices for how you feel, above Philippians 4:7"
								width={720}
								height={1564}
								className="block w-[220px] sm:w-[250px] lg:w-[270px] h-auto"
								fetchPriority="high"
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
