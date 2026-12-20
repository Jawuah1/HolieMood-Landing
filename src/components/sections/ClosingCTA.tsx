import type { StoreLinks } from "../../types/app";
import StoreButton from "../ui/StoreButton";

export default function ClosingCTA({ storeLinks }: { storeLinks: StoreLinks }) {
	return (
		<section className="py-16 md:py-24">
			<div className="container mx-auto px-6">
				<div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-primary to-brand-secondary px-6 py-14 text-center text-white shadow-premium md:py-20">
					<div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
					<div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />

					<div className="relative">
						<h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4 text-balance">
							Find the verse for today
						</h2>
						<p className="mx-auto mb-8 max-w-xl text-lg text-white/90 font-medium">
							Tell HolieMood how you feel and get Scripture to sit with.
						</p>
						<div className="flex flex-col sm:flex-row items-center justify-center gap-4">
							<StoreButton
								store="apple"
								href={storeLinks.apple}
								label="Download on the"
								storeName="App Store"
							/>
							<StoreButton
								store="google"
								href={storeLinks.google}
								label="Get it on"
								storeName="Google Play"
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
