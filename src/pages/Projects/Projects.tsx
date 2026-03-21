import todoList from "/Projects/todo-list.png";
import youtubePage from "/Projects/youtube-homepage.png";
import stonePaperScissor from "/Projects/stone-paper-scissor.png";
import currencyConverter from "/Projects/currency-converter.png";
import { MoveUpRight } from "lucide-react";
import { slugify } from "../../utils/slugify";
import { useNavigate } from "react-router-dom";

export default function Projects() {

  const navigate = useNavigate();

  const projectList = [
    {
      id: 1,
      title: "Todo List",
      alt: "Todo List Application",
      description: "A simple and intuitive todo list application to manage tasks efficiently. And uses the full list to diaply all th concept in the screen",
      image: todoList,
      link: "",
    },
    {
      id: 2,
      title: "Youtube Homepage Clone",
      alt: "Youtube Homepage Clone Application",
      description: "A simple and intuitive todo list application to manage tasks efficiently.",
      image: youtubePage,
      link: "",
    },
    {
      id: 3,
      title: "Stone Paper Scissor",
      alt: "Stone Paper Scissor Application",
      description: "A simple and intuitive todo list application to manage tasks efficiently.",
      image: stonePaperScissor,
      link: "",
    },
    {
      id: 4,
      title: "Currency Converter",
      alt: "Currency Converter Application",
      description: "A simple and intuitive todo list application to manage tasks efficiently.",
      image: currencyConverter,
      link: "https://tharunkumarsubburaj.github.io/Curency-Conventer/",
    },
  ];

  return (
    <section id="projects">
      <div className="bg-darkGray/95 text-white flex justify-center px-[3%] py-[8%] sm:py-16">
        <div className="w-full flex flex-col gap-4">
          {/* Heading */}
          <div className=" mb-[2%] ">
            <h2 className="text-sm sm:text-base tracking-[0.3em] text-brownOrange/80">
              PROJECTS
            </h2>
            <div className="mt-2 h-[3px] w-24 sm:w-26 bg-brownOrange/80 rounded-full" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projectList.map((project, index) => { 
              const slug = slugify(project.title);
              return(
                <div key={index} onClick={() => navigate(`/projects/${slug}`)} className="bg-lightGray/5 relative border border-lightGray/50 rounded-2xl p-1 flex flex-col items-center">
                  <img src={project.image} alt={project.alt} className=" h-100 object-cover rounded-2xl " />
                  <div className=" absolute space-x-5 flex items-end bg-black/30 backdrop-blur-xs rounded-2xl justify-between w-full px-[5%] sm:px-[3%] pb-[4%] h-full top-0 left-0 ">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                      <h3 className="text-base line-clamp-1 mb-2">{project.description}</h3>
                    </div>
                    <button
                      className="mt-auto mb-[4%] sm:mb-0 inline-block p-2 sm:p-4 bg-brownOrange/60 hover:bg-brownOrange text-sm font-medium rounded-full transition-all duration-1000 ease-in"
                    >
                      <MoveUpRight className=" size-6 " />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
