import Breadcrumb from "../components/Breadcrumb";
import { useRouter } from "next/router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { SmoothNextImage } from "../components/SmoothImage";
import { Reveal, revealProps } from "../components/Reveal";

const projects = [
  {
    id: 6,
    title: "Roze",
    src: "roze.jpeg",
    caption: "Launch website",
    description: "The agent you don’t have to prompt",
    website: "https://roze.ai/",
    x: "https://x.com/meganwu_/status/2125643202858479889",
  },
  {
    id: 1,
    title: "Hack the North",
    src: "hackthenorthmockup.png",
    caption: "Canada's largest hackathon",
    description:
      "Frontend organizer for the main static site & application portal",
    technologies: ["Typescript", "Styled components"],
    github: "https://github.com/hackthenorth/2024.hackthenorth.com",
    website: "https://2024.hackthenorth.com/",
  },
  {
    id: 2,
    title: "Split",
    src: "split.png",
    caption: "custom splitwise 💸",
    description: "Easily track expenses and collect debts amongst friends",
    technologies: ["TypeScript", "Prisma"],
    website: "https://split-0.vercel.app/",
  },

  {
    id: 3,
    title: "Sparks",
    src: "sparks.png",
    caption: "Hinge data visualizer",
    description: "A fun way to learn more about your Hinge statistics 👀",
    technologies: ["Typescript"],
    github: "https://github.com/mw-171/sparks",
    website: "https://sparkss.vercel.app/",
  },
  {
    id: 4,
    title: "To-done",
    src: "todonemockup.png",
    caption: "Inline TODOs tracker",
    description: "A vscode extension that makes tracking TODOs easy as pie",
    technologies: ["Node.js", "TypeScript"],
    github: "https://github.com/mw-171/to-done",
    website:
      "https://marketplace.visualstudio.com/items?itemName=omega3.to-done",
  },
  {
    id: 5,
    title: "VoCal",
    src: "vocalmockup.png",
    caption: "AI voice-to-text scheduling",
    description: "Simplify creating calendar events",
    technologies: [
      "TypeScript",
      "Whisper",
      "Google OAuth",
      "Next.js",
      "Tailwind",
    ],
    github: "https://github.com/mw-171/VoCal",
    website: "https://myvocal.ca/",
  },
];

//TODO: redo the layout/styling of this page
export default function Portfolio() {
  const router = useRouter();
  const from = Array.isArray(router.query.from)
    ? router.query.from[0]
    : router.query.from;
  return (
    <div className="min-h-screen bg-cover bg-center overflow-auto">
      <div className="pt-8">
        <div className="mx-auto max-w-[720px] px-4">
          <Reveal index={0}>
            <Breadcrumb page="portfolio" from={from as string | undefined} />
          </Reveal>
          <div
            {...revealProps(
              1,
              "flex justify-center items-center pb-8 text-gray-500 cursor-default",
            )}
          >
            <span>a glimpse into some of my work ⊹ ࣪ ˖</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4">
            {projects.map((project, index) => {
              return (
                <div
                  key={project.id}
                  {...revealProps(
                    2 + index * 1.2,
                    "group flex flex-col cursor-default",
                  )}
                >
                  <div className="relative w-full h-48 sm:h-36 bg-muted overflow-hidden">
                    <SmoothNextImage
                      src={`/${project.src}`}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 240px"
                      priority={index < 3}
                      containerClassName="h-full"
                      className="object-cover group-hover:scale-105 transition-transform"
                    />

                    {/* Hover overlay content */}
                    <div className="absolute inset-0 bg-gray-800 bg-opacity-75 transition-opacity duration-300 flex flex-col justify-end py-3 px-4 sm:px-3 opacity-0 group-hover:opacity-100">
                      <div className="flex gap-3 items-center mb-1">
                        {project.github ? (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} on GitHub`}
                          >
                            <FontAwesomeIcon
                              icon={faGithub}
                              className="text-gray-300 hover:text-white text-sm"
                            />
                          </a>
                        ) : null}
                        {"x" in project && project.x ? (
                          <a
                            href={project.x}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} on X`}
                          >
                            <FontAwesomeIcon
                              icon={faXTwitter}
                              className="text-gray-300 hover:text-white text-sm"
                            />
                          </a>
                        ) : null}
                        <a
                          href={project.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.title}`}
                        >
                          <FontAwesomeIcon
                            icon={faArrowUpRightFromSquare}
                            className="text-gray-300 hover:text-white text-sm"
                          />
                        </a>
                      </div>

                      <p className="text-xs text-gray-300 line-clamp-2 pr-24 sm:pr-0">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <h3 className="text-sm font-semibold text-foreground mt-2 text-gray-700">
                    {project.title}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-1 text-gray-500">
                    {project.caption}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

