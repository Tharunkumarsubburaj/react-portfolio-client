import type { Project } from "./ProjectBanner";

import todoList from "/Projects/todo-list.png";
import youtubePage from "/Projects/youtube-homepage.png";
import stonePaperScissor from "/Projects/stone-paper-scissor.png";
import currencyConverter from "/Projects/currency-converter.png";
import { useParams } from "react-router-dom";
import { slugify } from "../../utils/slugify";

export default function ProjectDetailCard() {

    const projectList: Project[] = [
        {
            id: 1,
            title: "Todo List",
            alt: "Todo List Application",
            description:
            "A simple and intuitive todo list application to manage tasks efficiently. And uses the full list to diaply all th concept in the screen",
            image: todoList,
            video: todoList,
            link: "",
            techStacks: ["React", "TypeScript", "CSS"],
            newSkills: ["State Management", "Component Design"],
            duration: "2 Weeks",
            briefExplanation:"This project helped me understand the fundamentals of React and TypeScript. I learned how to manage state effectively and design reusable components.",
        },
        {
            id: 2,
            title: "Youtube Homepage Clone",
            alt: "Youtube Homepage Clone Application",
            description:
            "A simple and intuitive todo list application to manage tasks efficiently.",
            image: youtubePage,
            video: youtubePage,
            link: "",
            techStacks: ["HTML", "CSS", "JavaScript"],
            newSkills: ["Responsive Design", "API Integration"],
            duration: "3 Weeks",
            briefExplanation:"Building this Youtube homepage clone enhanced my skills in creating responsive web designs and integrating third-party APIs to fetch dynamic content.",
        },
        {
            id: 3,
            title: "Stone Paper Scissor",
            alt: "Stone Paper Scissor Application",
            description:
            "A simple and intuitive todo list application to manage tasks efficiently.",
            image: stonePaperScissor,
            video: stonePaperScissor,
            link: "",
            techStacks: ["JavaScript", "HTML", "CSS"],
            newSkills: ["Game Logic", "User Interaction"],
            duration: "1 Week",
            briefExplanation:"This project allowed me to implement game logic and improve user interaction techniques, making the game engaging and fun to play.",
        },
        {
            id: 4,
            title: "Currency Converter",
            alt: "Currency Converter Application",
            description:
            "A simple and intuitive todo list application to manage tasks efficiently.",
            image: currencyConverter,
            video: currencyConverter,
            link: "https://tharunkumarsubburaj.github.io/Curency-Conventer/",
            techStacks: ["React", "API", "CSS"],
            newSkills: ["API Handling", "Data Formatting"],
            duration: "2 Weeks",
            briefExplanation:"Creating this currency converter helped me learn how to handle APIs for real-time data and format that data for user-friendly display.",
        },
    ];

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
    <section className="bg-darkGray text-white p-[3%]">
        <div className=" mb-[6%] sm:mb-[2%] ">
            <h2 className=" text-sm sm:text-base tracking-[0.3em] text-brownOrange/80">
            PROJECT DETAILS
            </h2>
            <div className="mt-2 h-[3px] w-44 sm:w-48 bg-brownOrange/80 rounded-full" />
        </div>
        <div className=" grid grid-cols-1 md:grid-cols-3 md:space-x-6 space-y-6 ">
            <div className="bg-lightGray/5 border border-lightGray/50 rounded-2xl space-y-2 p-[4%] sm:p-[2%]">
                <h2 className=" text-lg sm:text-2xl text-brownOrange/80 ">Teck Stack:</h2>
                <ul className=" space-y-2 pl-[7%] ">
                    {project.techStacks?.map((tech, index) => (
                        <li key={index} className=" list-inside text-lightGray text-sm sm:text-base">
                            {tech}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="bg-lightGray/5 border border-lightGray/50 rounded-2xl space-y-2 p-[4%] sm:p-[2%]">
                <h2 className=" text-lg sm:text-2xl text-brownOrange/80 ">New Skills:</h2>
                <ul className=" space-y-2 pl-[7%] ">
                    {project.newSkills?.map((skill, index) => (
                        <li key={index} className=" list-inside text-lightGray text-sm sm:text-base">
                            {skill}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="bg-lightGray/5 border border-lightGray/50 rounded-2xl space-y-2 p-[4%] sm:p-[2%]">
                <h2 className=" text-lg sm:text-2xl text-brownOrange/80 ">Duration:</h2>
                <ul className=" space-y-2 pl-[7%] ">
                    <li className=" list-inside text-lightGray text-sm sm:text-base">
                        {project.duration}
                    </li>
                </ul>
            </div>
            <div className="bg-lightGray/5 border border-lightGray/50 rounded-2xl space-y-2 p-[4%] sm:p-[2%] md:col-span-3">
                <h2 className=" text-lg sm:text-2xl text-brownOrange/80 ">Brief Explanation:</h2>
                <ul className=" space-y-2 pl-[2%] ">
                    <li className=" list-inside text-lightGray ml-[2%] text-justify hyphens-auto text-sm sm:text-base">
                        {project.briefExplanation}
                    </li>
                </ul>
            </div>
            <div className=" md:col-span-3 ">
                <h2 className=" text-lg sm:text-2xl text-brownOrange/80 ">Video:</h2>
                <img src={project.video} className=" mt-4 w-full rounded-2xl border border-lightGray/50 h-60 sm:h-full object-cover " />   
            </div>
        </div>
    </section>
  );
}
