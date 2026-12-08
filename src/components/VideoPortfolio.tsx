import { useRef, useState } from 'react';
import { ArrowLeft, ExternalLink, Play } from 'lucide-react';

const galleryUrl = 'https://drive.google.com/drive/folders/1TOUmr2QKGIjDnbp7tMr6XND7cpVlhsNS';

const videos = [
  {
    id: '1MF371279zWowfLfOGh-eELW-00l07a_D',
    file: 'colaj-nunta.mp4',
    title: 'Colaj de nuntă cu DJ, muzică acustică și momente live',
    description: 'Un colaj care reunește partea acustică, momentele live și petrecerea cu DJ. Vezi cum se pot combina aceste formule pe parcursul unei nunți.',
  },
  {
    id: '1KYmiwqtdyT65J_Qizp0k_yrG4NgDUd1G',
    file: 'dj-nunta-dans.mp4',
    title: 'Muzică pentru ringul de dans la nuntă',
    description: 'Vezi cum arată ringul de dans la o petrecere cu DJ de nuntă de la S4Music Events. Clipul surprinde momente de dans ale invitaților pe muzica aleasă pentru petrecere.',
  },
  {
    id: '1Yzg9Pm4TcewmJklwhjVfhvZBXKCVRDk-',
    file: 'silvia-hore.mp4',
    title: 'Solistă de nuntă pentru hore și muzică populară',
    description: 'Ascultă un fragment din repertoriul Silviei, solista S4Music Events. Horele cântate live pot face parte din programul de muzică populară al pachetului DJ + solistă pentru nuntă.',
  },
  {
    id: '1IHZYl1_PNfR9kIuNmnUjcDbpNeTMBEPL',
    file: 'petrecere-acustica.mp4',
    title: 'Muzică live pentru petreceri private – chitară și percuție',
    description: 'Vezi cum sună chitara și percuția la o petrecere privată cu S4Music Events. Formula acustică cu chitară și cajón este disponibilă pentru petreceri private și evenimente restrânse.',
    thumbnail: '/petrecere-acustica-thumbnail.jpg',
  },
];

function PortfolioPlayer({ id, file, title, thumbnail }: (typeof videos)[number]) {
  const player = useRef<HTMLVideoElement>(null);
  const [opened, setOpened] = useState(false);
  const [needsDrive, setNeedsDrive] = useState(false);

  if (needsDrive) {
    return (
      <iframe
        src={`https://drive.google.com/file/d/${id}/preview`}
        title={title}
        allowFullScreen
        className="aspect-video w-full bg-black"
      />
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-black">
      <video
        ref={player}
        aria-label={title}
        src={`/${file}`}
        preload="none"
        playsInline
        controls={opened}
        onError={() => setNeedsDrive(true)}
        className="absolute inset-0 h-full w-full object-contain"
      />
      {!opened && (
        <button
          type="button"
          aria-label={`Redă videoclipul: ${title}`}
          onClick={() => {
            const video = player.current;
            if (video) {
              setOpened(true);
              video.play().catch(() => setNeedsDrive(true));
            }
          }}
          className="group absolute inset-0 grid place-items-center bg-black focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-purple-300"
        >
          <img
            src={thumbnail ?? `https://drive.google.com/thumbnail?id=${id}&sz=w960`}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-contain"
          />
          <span aria-hidden="true" className="relative grid h-14 w-14 place-items-center rounded-full bg-black/75 text-white ring-1 ring-white/70 transition-colors group-hover:bg-purple-700">
            <Play size={24} />
          </span>
        </button>
      )}
    </div>
  );
}

export default function VideoPortfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      <header className="border-b border-white/10">
        <nav aria-label="Navigare portofoliu" className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-5">
          <a href="/" className="inline-flex items-center gap-2 font-semibold hover:text-purple-300">
            <ArrowLeft size={18} aria-hidden="true" />
            S4Music Events
          </a>
          <a href="/#contact" className="font-semibold text-purple-300 hover:text-white">
            Verifică disponibilitatea
          </a>
        </nav>
      </header>

      <main className="container mx-auto px-4 py-12 md:py-20">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h1 className="mb-5 text-4xl font-bold md:text-5xl">
            DJ și solistă live la nuntă
            <span className="mt-2 block bg-gradient-to-r from-purple-400 to-accent-500 bg-clip-text text-transparent">
              Filmări de la evenimente
            </span>
          </h1>
          <p className="text-lg text-gray-300">
            Vezi momente acustice, hore cu Silvia și petreceri cu DJ.
            S4Music Events cântă la nunți în București, Ilfov, Argeș și în toată România.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {videos.map((video) => {
            const { id, title, description } = video;
            return (
              <article key={id} className="flex flex-col overflow-hidden rounded-xl border border-gray-800 bg-gray-900">
                <PortfolioPlayer {...video} />
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="mb-3 text-xl font-bold">{title}</h2>
                  <p className="mb-5 text-gray-300">{description}</p>
                  <a
                    href={galleryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 self-start font-medium text-purple-300 hover:text-white"
                  >
                    Vezi galeria în Google Drive <ExternalLink size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a
            href={galleryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-purple-400 px-7 py-3 font-semibold text-purple-200 hover:text-white"
          >
            Vezi galeria completă în Google Drive <ExternalLink size={16} aria-hidden="true" />
          </a>
          <a href="/#contact" className="rounded-full bg-gradient-to-r from-purple-600 to-accent-500 px-7 py-3 font-semibold hover:from-purple-700 hover:to-accent-700">
            Cere ofertă pentru nuntă
          </a>
          <a href="/#services" className="rounded-full border border-purple-400 px-7 py-3 font-semibold text-purple-200 hover:text-white">
            Vezi pachetele de nuntă
          </a>
        </div>
      </main>
    </div>
  );
}
