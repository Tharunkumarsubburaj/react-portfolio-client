// src/pages/Projects/ProjectBanner.tsx
import { useParams } from "react-router-dom";
import { slugify } from "../../utils/slugify";

import todoList from "/Projects/todo-list.png";
import youtubePage from "/Projects/youtube-homepage.png";
import stonePaperScissor from "/Projects/stone-paper-scissor.png";
import currencyConverter from "/Projects/currency-converter.png";
import { ArrowRight } from "lucide-react";

export type Project = {
  id: number;
  title: string;
  alt: string;
  description: string;
  image: string;
  video?: string;
  link: string;
  techStacks?: string[];
  newSkills?: string[];
  briefExplanation?: string;
  duration?: string;
};

const projectList: Project[] = [
  {
    id: 1,
    title: "Todo List",
    alt: "Todo List Application",
    description:
      "A simple and intuitive todo list application to manage tasks efficiently. And uses the full list to diaply all th concept in the screen",
    image: todoList,
    link: "https://tharunkumarsubburaj.github.io/to-do-list/",
    techStacks: ["React", "TypeScript", "CSS"],
    newSkills: ["State Management", "Component Design"],
    briefExplanation:
      "This project helped me understand the fundamentals of React and TypeScript. I learned how to manage state effectively and design reusable components.",
  },
  {
    id: 2,
    title: "Youtube Homepage Clone",
    alt: "Youtube Homepage Clone Application",
    description:
      "A simple and intuitive todo list application to manage tasks efficiently.",
    image: youtubePage,
    link: "https://tharunkumarsubburaj.github.io/you-tube-homepage-clone/",
    techStacks: ["HTML", "CSS", "JavaScript"],
    newSkills: ["Responsive Design", "API Integration"],
    briefExplanation:
      "Building this Youtube homepage clone enhanced my skills in creating responsive web designs and integrating third-party APIs to fetch dynamic content.",
  },
  {
    id: 3,
    title: "Stone Paper Scissor",
    alt: "Stone Paper Scissor Application",
    description:
      "A simple and intuitive todo list application to manage tasks efficiently.",
    image: stonePaperScissor,
    link: "https://tharunkumarsubburaj.github.io/Stone-Paper-Scissor/",
    techStacks: ["JavaScript", "HTML", "CSS"],
    newSkills: ["Game Logic", "User Interaction"],
    briefExplanation:
      "This project allowed me to implement game logic and improve user interaction techniques, making the game engaging and fun to play.",
  },
  {
    id: 4,
    title: "Currency Converter",
    alt: "Currency Converter Application",
    description:
      "A simple and intuitive todo list application to manage tasks efficiently.",
    image: currencyConverter,
    link: "https://tharunkumarsubburaj.github.io/Curency-Conventer/",
    techStacks: ["React", "API", "CSS"],
    newSkills: ["API Handling", "Data Formatting"],
    briefExplanation:
      "Creating this currency converter helped me learn how to handle APIs for real-time data and format that data for user-friendly display.",
  },
];

export default function ProjectBanner() {
  const { slug } = useParams<{ slug: string }>();

  const project = projectList.find((p) => slugify(p.title) === slug);

  if (!project) {
    return (
      <div className="text-white p-8">
        <h2>Project not found</h2>
      </div>
    );
  }

  return (
    <div className=" text-white h-120 sm:h-full">
      <div className="bg-lightGray/5 relative flex flex-col items-center">
        <img
          src={project.image}
          alt={project.alt}
          className="object-cover h-120 sm:h-full"
        />
        <div className="absolute bg-black/30 backdrop-blur-xs w-full px-[3%] pb-[4%] h-full top-0 left-0 flex flex-col justify-end">
          <div>
            <h1 className=" text-2xl sm:text-4xl font-semibold mb-2">
              {project.title}
            </h1>
            <h2 className=" text-xs sm:text-base mb-2">
              {project.description}
            </h2>
            <button 
              className=" bg-brownOrange/80 text-lightGray p-3 rounded-xl flex gap-2 text-lg items-center hover:bg-brownOrange transition"
              onClick={() => window.open(project.link, "_blank")}
            >
              visit project
              <ArrowRight size={16} className=" ml-1 -rotate-45 " />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
