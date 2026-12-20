import { FaApple, FaGooglePlay } from "react-icons/fa";
import type { StoreButtonProps } from "../../types/app";

export default function StoreButton({
	store,
	href,
	label,
	storeName,
}: StoreButtonProps) {
	const Icon = store === "apple" ? FaApple : FaGooglePlay;

	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className="group flex items-center gap-3 bg-brand-dark text-white px-6 py-3.5 rounded-xl hover:bg-black transition-all duration-300 hover:scale-105 hover:shadow-glow min-w-[200px] relative overflow-hidden"
		>
			{/* Shine effect */}
			<div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />

			<Icon className="text-3xl" />
			<div className="flex flex-col items-start text-left">
				<span className="text-[10px] uppercase font-bold tracking-wider opacity-80 leading-none mb-1">{label}</span>
				<span className="text-lg font-bold leading-none tracking-tight">{storeName}</span>
			</div>
		</a>
	);
}
