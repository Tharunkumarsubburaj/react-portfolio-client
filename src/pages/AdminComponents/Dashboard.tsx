import { useNavigate } from "react-router-dom";
import MiniLineChart from "../../components/MiniLineChart";

const projectData = [
  { name: "Jan", value: 2 },
  { name: "Feb", value: 4 },
  { name: "Mar", value: 3 },
  { name: "Apr", value: 6 },
  { name: "May", value: 5 },
];

const skillsData = [
  { name: "Jan", value: 30 },
  { name: "Feb", value: 40 },
  { name: "Mar", value: 45 },
  { name: "Apr", value: 55 },
  { name: "May", value: 60 },
];

const contactData = [
  { name: "Jan", value: 5 },
  { name: "Feb", value: 8 },
  { name: "Mar", value: 6 },
  { name: "Apr", value: 10 },
  { name: "May", value: 12 },
];

const skillCategoryData = [
  { name: "Jan", value: 3 },
  { name: "Feb", value: 5 },
  { name: "Mar", value: 7 },
  { name: "Apr", value: 8 },
  { name: "May", value: 9 },
];

export default function Dashboard() {
  
  const navigate = useNavigate();

  return (
    <section className="bg-darkGray min-h-screen flex flex-col px-[2%]">
      <div className="mt-[1%]">
        <h1 className="text-brownOrange font-semibold text-2xl">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
          {/* Project */}
          <div className="bg-lightGray/10 border border-lightGray/50 p-[2%] rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-lg font-semibold">Project</h1>
              <span className="text-sm text-lightGray/80">
                12 total
              </span>
            </div>
            <MiniLineChart data={projectData} color="#22c55e" />
            <div>
              <h2>Latest Projects</h2>
              <ul className=" list-disc list-inside ">
                <li>Project A</li>
                <li>Project B</li>
                <li>Project C</li>
              </ul>
            </div>
            <button>
              <span className="text-sm text-brownOrange hover:underline" onClick={() => navigate("/admin/projects")}>
                View All Projects
              </span>
            </button>
          </div>

          {/* Skills */}
          <div className="bg-lightGray/10 border border-lightGray/50 p-[2%] rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-lg font-semibold">Skills</h1>
              <span className="text-sm text-lightGray/80">
                18 total
              </span>
            </div>
            <MiniLineChart data={skillsData} color="#3b82f6" />
            <div>
              <h2>Latest Skills</h2>
              <ul className=" list-disc list-inside ">
                <li>Skill A</li>
                <li>Skill B</li>
                <li>Skill C</li>
              </ul>
            </div>
            <button>
              <span className="text-sm text-brownOrange hover:underline">
                View All Skills
              </span>
            </button>
          </div>

          {/* Contact */}
          <div className="bg-lightGray/10 border border-lightGray/50 p-[2%] rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-lg font-semibold">Contact</h1>
              <span className="text-sm text-lightGray/80">
                24 messages
              </span>
            </div>
            <MiniLineChart data={contactData} color="#f97316" />
            <div>
              <h2>Latest Contacts</h2>
              <ul className=" list-disc list-inside ">
                <li>Contact A</li>
                <li>Contact B</li>
                <li>Contact C</li>
              </ul>
            </div>
            <button>
              <span className="text-sm text-brownOrange hover:underline">
                View All Contacts
              </span>
            </button> 
          </div>

          {/* Skill Category */}
          <div className="bg-lightGray/10 border border-lightGray/50 p-[2%] rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-lg font-semibold">Skill Category</h1>
              <span className="text-sm text-lightGray/80">
                6 categories
              </span>
            </div>
            <MiniLineChart data={skillCategoryData} color="#a855f7" />
            <div>
              <h2>Latest Skill Categories</h2>
              <ul className=" list-disc list-inside ">
                <li>Category A</li>
                <li>Category B</li>
                <li>Category C</li>
              </ul>
            </div>
            <button>
              <span className="text-sm text-brownOrange hover:underline">
                View All Skill Categories
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
