const links = [
	{ label: "X", href: "https://x.com/zshluismi" },
	{ label: "LinkedIn", href: "https://linkedin.com/in/luismibm" },
	{ label: "GitHub", href: "https://github.com/luismibm" },
];

const linkStyle =
	"underline decoration-neutral-700 underline-offset-4 transition-colors hover:decoration-current";

export default function Page() {
	return (
		<div className="space-y-12">
			<header className="space-y-2">
				<h1 className="font-medium">Luis Miguel Benítez</h1>
				<div className="text-neutral-500">
					<p>Start somewhere.</p>
					<p>Otherwise, you may not start at all.</p>
				</div>
			</header>

			<ul className="space-y-2">
				{links.map((link) => (
					<li key={link.href}>
						<a href={link.href} className={linkStyle}>
							{link.label}
						</a>
					</li>
				))}
			</ul>

			<p>
				<a href="mailto:luismiguel@overcaffeinated.dev" className={linkStyle}>
					luismiguel@overcaffeinated.dev
				</a>
			</p>
		</div>
	);
}
