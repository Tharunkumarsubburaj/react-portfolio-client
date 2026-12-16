export default function Home() {

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main
      id="home"
      className="text-lightGray bg-darkGray/95 py-[30%] sm:py-[12%] flex justify-center items-center space-y-20 sm:space-y-10 flex-col sm:flex-row"
    >
      <div className="flex justify-center px-[3%] sm:w-1/2 flex-col">
        <div>
          <h1 className=" text-base sm:text-xl">Hey, I'm Tharun Kumar</h1>
        </div>
        <div>
          <h1 className=" text-4xl sm:text-6xl font-semibold text-brownOrange/80 leading-tight mt-2">
            Web <br /> Developer
          </h1>
        </div>
        <div>
          <p className=" text-sm sm:text-base">
            A Web Developer passionate about creating beautiful, functional websites. With experience in React, Next.js, and Node.js, I help businesses build modern online experiences that are fast, user‑friendly, and robust.
          </p>
        </div>
        <div className="space-x-4 mt-4">
          <button className=" border border-brownOrange transition-all duration-900 ease-in-out text-brownOrange hover:text-white/80 hover:bg-brownOrange text-sm p-[3%] sm:p-[2%] rounded-2xl " onClick={() => scrollToSection("getInTouch")}>Contact Me</button>
          <button className=" border border-brownOrange transition-all duration-900 ease-in-out text-brownOrange hover:text-white/80 hover:bg-brownOrange text-sm p-[3%] sm:p-[2%] rounded-2xl " onClick={() => scrollToSection("projects")}>Browse Projects</button>
        </div>
      </div>

      <div className="sm:w-1/2">
        <div className="flex justify-center">
          <div
            className="
              relative flex items-center justify-center
              before:content-[''] before:absolute before:size-30 lg:before:size-50
              before:rounded-full before:bg-brownOrange/40 before:opacity-60
              before:animate-[ping_2s_linear_infinite]
              after:content-[''] after:absolute after:size-34 lg:after:size-60
              after:rounded-full after:bg-brownOrange/25 after:opacity-50
              after:animate-[ping_2s_linear_infinite]
            "
          >
            <img
              src="/Home/my-pic-2.jpeg"
              alt="Tharun Kumar"
              className="relative z-10 size-42 lg:size-80 object-cover rounded-full"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
