import { Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import { useAppDispatch } from "../../app/hooks";
import { createContact } from "../features/contactSlice";
import { useNavigate } from "react-router-dom";

export default function GetInTouch() {
  
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [ userForm, setUserForm ] = useState({
    name: "",
    emailid: "",
    message: ""
  });

  const handleChanges = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>) => {

    const { name, value } = e.target;
    setUserForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      dispatch(createContact(userForm));
      setUserForm({
        name: "",
        emailid: "",
        message: ""
      });
    } catch (error) {
      console.error("Error submitting contact form:", error);
    }
  };

  return (
    <section id="getInTouch">
      <div className="bg-darkGray text-white flex flex-col items-center space-y-12 justify-center p-[3%] ">
        <div>
            <h2 className=" tracking-[0.3em] text-brownOrange/80">
              GET IN TOUCH
            </h2>
            <div className="mt-2 h-[3px] w-40 bg-brownOrange/80 rounded-full" />
          </div>
        <p className="text-center mb-8">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Feel free to reach out to me through any of the platforms below.
        </p>
        <form className=" flex flex-col justify-center items-center space-y-3 " onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={userForm.name}
            placeholder="Your Name"
            onChange={(e) => handleChanges(e)}
            className="p-3 rounded-lg border border-lightGray/50 bg-lightGray/5 placeholder-lightGray text-white outline-0 focus:border-brownOrange/80 focus:ring-1 focus:ring-brownOrange/80 w-64 sm:w-96"
          />
          <input
            type="email"
            name="emailid"
            value={userForm.emailid}
            placeholder="Your Email"
            onChange={(e) => handleChanges(e)}
            className="p-3 rounded-lg border border-lightGray/50 bg-lightGray/5 placeholder-lightGray text-white outline-0 focus:border-brownOrange/80 focus:ring-1 focus:ring-brownOrange/80 w-64 sm:w-96"
          />
          <textarea
            placeholder="Your Message"
            name="message"
            value={userForm.message}
            onChange={(e) => handleChanges(e)}
            className="p-3 rounded-lg border border-lightGray/50 bg-lightGray/5 placeholder-lightGray text-white outline-0 focus:border-brownOrange/80 focus:ring-1 focus:ring-brownOrange/80 w-64 sm:w-96"
          />
          <button
            type="submit"
            className="p-3 rounded-lg bg-brownOrange hover:bg-brownOrange/80 text-white font-medium transition"
          >
            Send Message
          </button>
        </form>
        <div className=" flex justify-center space-x-4">
          <a href="mailto:tharunkumarsubburaj@gmail.com" target="_blanck" className="text-brownOrange hover:bg-brownOrange/20 p-[10%] rounded-full transition-all duration-1000 ease-in-out "><Mail className=" size-8 " /></a>
          <a href="https://www.linkedin.com/in/tharun-kumar-84977926a/" target="_blanck" className="text-brownOrange hover:bg-brownOrange/20 p-[10%] rounded-full transition-all duration-1000 ease-in-out"><Linkedin className=" size-8 " /></a>
          <a href="https://github.com/Tharunkumarsubburaj" target="_blanck" className="text-brownOrange hover:bg-brownOrange/20 p-[10%] rounded-full transition-all duration-1000 ease-in-out "><Github className=" size-8 " /></a>
        </div>
        <footer>
          <p className=" text-sm text-gray-400 ">© 2025 <span className=" text-brownOrange/80 " onClick={() => navigate('/admin')}>Tharun Kumar</span>. All rights reserved.</p>
        </footer>
      </div>
    </section>
  )
}
