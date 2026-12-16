import { Download } from "lucide-react";

export default function About() {

  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/tharun'sResume-2.pdf"; // Path to your PDF in public folder
    link.download = "Tharun_Kumar_CV.pdf"; // Filename when downloaded
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="profile"
      className=" bg-darkGray text-white w-full flex items-center justify-center p-[5%] px-[3%] "
    >
      <div className=" w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Image side */}
        <div className="flex justify-center">
          <div className="relative">
            {/* back card */}
            <div className="hidden sm:block absolute -top-6 -left-6 h-[420px] w-[280px] bg-lightGray/5 rounded-md" />
            {/* front card */}
            <div className="relative h-[420px] w-[280px] bg-[#d1d5db] rounded-md flex items-end justify-   overflow-hidden">
              <img
                src="/Home/my-pic.jpeg"
                alt="Tharun Kumar"
                className="h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Text side */}
        <div className="space-y-6">
          <div>
            <h2 className=" text-sm tracking-[0.3em] text-brownOrange/80">
              ABOUT ME
            </h2>
            <div className="mt-2 h-[3px] w-25 sm:w-28 bg-brownOrange/80 rounded-full" />
          </div>

          <div className="space-y-3">
            <h2 className=" text-base sm:text-xl font-semibold">
              Hi There! I&apos;m Tharun Kumar,
            </h2>
            <p className=" text-xs sm:text-sm text-gray-300 leading-relaxed">
              A Web Developer passionate about creating beautiful, functional
              websites. With experience in React, Next.js, and Node.js, I help
              businesses build modern online experiences that are fast,
              user‑friendly, and robust.
            </p>
            <p className=" text-xs sm:text-sm text-gray-300 leading-relaxed">
              I love working on interactive UIs, smooth animations, and clean
              code architecture, while focusing on performance and responsive
              design for all devices.
            </p>
            <p className=" text-xs sm:text-sm text-gray-300 leading-relaxed">
              Let&apos;s connect and create something amazing together!
            </p>
          </div>

          <div>
            <button 
              className="inline-flex items-center px-6 py-3 rounded-md bg-brownOrange/70 hover:bg-brownOrange text-xs sm:text-sm font-medium transition-all duration-900 ease-in-out"
              onClick={handleDownloadCV}
            >
              Download CV <Download className="size-4 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
