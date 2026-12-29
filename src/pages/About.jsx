import { FiInstagram } from "react-icons/fi";
import WhatsAppButton from "../components/WhatsAppButton";
import site from "../config/site";

export default function About() {
  return (
    <div className="wrap py-10 sm:py-16 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <img src="/campaign.webp" alt="Desert Diamond Suzani jacket, worn open and closed" className="w-full" />
      <div>
        <h1 className="font-display text-4xl sm:text-5xl">Clothes with something to say</h1>
        <div className="mt-6 space-y-4 text-lg leading-relaxed max-w-prose">
          <p>
            {site.name} is a small women's label for people who like colour. We started with velvet
            Suzani jackets and printed tote bags. Kurtis are next.
          </p>
          <p>
            Suzani is a style of embroidery from Central Asia, known for its big suns, flowers and
            vines. On our jackets you'll also find hares, camels, songbirds and a coral reef.
          </p>
          <p>New pieces go up on Instagram first. Follow along, or message us about anything you see there.</p>
        </div>
        <div className="flex flex-wrap gap-3 mt-8">
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <FiInstagram size={18} /> {site.instagramHandle}
          </a>
          <WhatsAppButton />
        </div>
      </div>
    </div>
  );
}
