import { appData } from "../../data/appData";
import { useEffect, useState } from "react";
import logoImage from "../../assets/Light-modified-modified.png";

const Header: React.FC = () => {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 20);
		};
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<header 
			className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
				scrolled 
					? "bg-white/80 backdrop-blur-lg border-b border-gray-100 py-3" 
					: "bg-transparent py-6"
			}`}
		>
			<div className="container mx-auto px-6 flex items-center justify-between">
				{/* Logo/Brand */}
				<a href="/" className="flex items-center gap-2 group">
					<img 
						src={logoImage.src} 
						alt="HolieMood Logo" 
						className="w-8 h-8 object-contain drop-shadow-md group-hover:drop-shadow-glow transition-all duration-300"
					/>
					<span className="text-xl font-bold text-brand-dark tracking-tight">
						HolieMood
					</span>
				</a>

				{/* Navigation Links */}
				<nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
					<a href="/#features" className="hover:text-brand-primary transition-colors">Features</a>
					<a href="/#screenshots" className="hover:text-brand-primary transition-colors">Screenshots</a>
					<a href="/#faq" className="hover:text-brand-primary transition-colors">FAQ</a>
					<a
						href={appData.storeLinks.apple}
						target="_blank"
						rel="noopener noreferrer"
						className="rounded-full bg-brand-dark px-5 py-2 text-white hover:bg-black transition-colors"
					>
						Download
					</a>
				</nav>
			</div>
		</header>
	);
};

export default Header;
