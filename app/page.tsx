
import Image from "next/image";

const socialLinks = [
  { name: "GitHub", url: "https://github.com/iamaekhan" },
  { name: "LinkedIn", url: "#" },
  { name: "Twitter", url: "https://twitter.com/iamaekhan" },
  { name: "Email", url: "#" },
];

const currrentYear = new Date().getFullYear();

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">

        {/* Navigation */}
        <nav className="mb-20 flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight">
            Portfolio<span className="text-blue-600">.</span>
          </h2>

          <a
            href="#about"
            className="text-sm text-gray-600 hover:text-blue-600 transition"
          >
            About me
          </a>
        </nav>

        {/* Hero Section */}
        <section className="flex flex-col-reverse items-start gap-10 sm:flex-row sm:items-center">

          <div className="flex-1">
            {/* <p className="mb-3 text-sm font-medium text-blue-600">
              Hello, welcome to my portfolio 👋
            </p> */}

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Ae Khan
            </h1>

            <h2 className="mt-3 text-xl text-gray-500">
              Financial & Equity Research Analyst
            </h2>

            <p className="mt-6 max-w-lg leading-7 text-gray-600">
              I am a Financial & Equity Research Analyst focused on financial markets, company valuation, and investment analysis.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#about"
                className="rounded-lg bg-gray-900 px-6 py-3 text-sm font-medium text-white hover:bg-gray-700 transition"
              >
                Learn More
              </a>

              <a
                href="#"
                className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium hover:bg-gray-50 transition"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative h-44 w-44 shrink-0 overflow-hidden rounded-2xl bg-gray-100 sm:h-56 sm:w-56">
            <Image
              src="/profile_img.jpeg"
              alt="Your profile picture"
              fill
              priority
              className="object-cover"
            />
          </div>

        </section>

        {/* About Section */}
        <section id="about" className="mt-28 border-t border-gray-200 pt-12">
          <h2 className="text-2xl font-bold tracking-tight">
            About Me
          </h2>

          <div className="mt-6 max-w-2xl space-y-4 leading-7 text-gray-600">
            <p>
              I analyze financial markets, evaluate businesses, and identify investment opportunities.
            </p>
            <p>
              My expertise spans equity research, financial statement analysis, financial modelling, company valuation, and portfolio management. I break down complex financial information, examine business performance, and translate data into meaningful investment insights.
            </p>

            <p>
              I am committed to continuously developing my analytical and technical skills, with a focus on both Nigerian and international financial markets.
            </p>
          </div>
        </section>

        {/* Social Links */}
        <section className="mt-20 border-t border-gray-200 pt-10">
          <h2 className="text-xl font-bold">Let's Connect</h2>

          <p className="mt-2 text-sm text-gray-500">
            Find me on these platforms.
          </p>

          <div className="mt-6 flex flex-wrap gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target={link.name === "Email" ? undefined : "_blank"}
                rel={link.name === "Email" ? undefined : "noopener noreferrer"}
                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition"
              >
                {link.name} ↗
              </a>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-24 border-t border-gray-200 pt-8 text-sm text-gray-400">
          © {currrentYear} Ae Khan. All rights reserved.
        </footer>

      </div>
    </main>
  );
}
