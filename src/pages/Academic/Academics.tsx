import { ChevronDown } from "lucide-react";
import { useState } from "react";

type Academics = {
  yearLabel: string; // "Present", "2023", "2022"
  college: string;
  degree: string;
  skills?: string;
  percentage?: string;
  duration?: string;
};

const Academics: Academics[] = [
  {
    yearLabel: "Present - 2024",
    college: "Rathinam Technical Campus",
    degree: "MCA",
    skills: "Nextjs, Nestjs, Mongodb",
    percentage: "8.0 CGPA",
    duration: "2 Years(2024 - 2026)",
  },
  {
    yearLabel: "2024 - 2021",
    college: "Sri Krishna Adithya College of Arts and Science",
    degree: "B.Sc. Computer Science",
    skills: "React, Nodejs, Expressjs, MYSQL",
    percentage: "8.0 CGPA",
    duration: "3 Years(2021 - 2024)",
  },
  {
    yearLabel: "2021 - 2019",
    college: "PERKS Matriculation Higher Secondary School",
    degree: "HSC - SSLC",
    skills: "HTML, CSS, JavaScript",
    percentage: "78% (HSC), 68.2% (SSLC)",
    duration: "2 Years(2019 - 2021)",
  },
];

export default function Experience() {
  const [showDetails, setShowDetails] = useState<Record<number, boolean>>({});

  const handleShowDetails = (index: number) => {
    setShowDetails((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <section
      id="academics"
      className="bg-darkGray text-white flex justify-center px-[3%] py-[8%] sm:py-16"
    >
      <div className="w-full flex flex-col gap-4">
        {/* Heading */}
        <div className=" mb-[2%] ">
          <h2 className=" text-sm sm:text-base tracking-[0.3em] text-brownOrange/80">
            MY ACADEMICS
          </h2>
          <div className="mt-2 h-[3px] w-37 sm:w-42 bg-brownOrange/80 rounded-full" />
        </div>
        <div>
          {Academics.map(
            (
              { yearLabel, college, degree, skills, percentage, duration },
              index
            ) => (
              <div
                key={yearLabel}
                className="mb-8 bg-lightGray/5 border border-lightGray/50 rounded-2xl p-[4%] sm:p-[2%]"
                onClick={() => handleShowDetails(index)}
              >
                <div className="flex items-center justify-between space-x-4 mb-4">
                  <div>
                    <h3 className="text-base sm:text-xl font-semibold">
                      {college}
                    </h3>
                    <p className="text-sm text-gray-400">{degree}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleShowDetails(index)}
                    className="text-brownOrange/80 font-mono lg:hover:underline lg:cursor-pointer transition-transform duration-300 ease-out flex items-center"
                  >
                    <span className="mr-1 text-xs uppercase tracking-[0.2em] hidden sm:inline" onClick={() => handleShowDetails(index)}>
                      {showDetails[index] ? "Hide" : "Details"}
                    </span>
                    <span
                      className={`transition-transform duration-300 ease-out ${
                        showDetails[index] ? "-rotate-180" : "rotate-0"
                      }`}
                      onClick={() => handleShowDetails(index)}
                    >
                      <ChevronDown />
                    </span>
                  </button>
                </div>

                <ul
                  className={`space-y-2 overflow-hidden transition-all duration-500 ease-in
              ${
                showDetails[index]
                  ? "max-h-96 opacity-100 translate-y-0"
                  : "max-h-0 opacity-0 translate-y-2"
              }`}
                >
                  {duration && (
                    <li className=" list-inside text-lightGray text-sm">
                      <span className=" text-brownOrange/80 font-semibold ">
                        Duration:
                      </span>{" "}
                      {duration}
                    </li>
                  )}
                  {skills && (
                    <li className=" list-inside text-lightGray text-sm">
                      <span className=" text-brownOrange/80 font-semibold ">
                        Skills:
                      </span>{" "}
                      {skills}
                    </li>
                  )}
                  {percentage && (
                    <li className=" list-inside text-lightGray text-sm">
                      <span className=" text-brownOrange/80 font-semibold ">
                        Percentage:
                      </span>{" "}
                      {percentage}
                    </li>
                  )}
                </ul>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
