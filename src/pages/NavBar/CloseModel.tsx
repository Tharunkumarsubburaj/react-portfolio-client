import { MoveLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom';

export default function CloseModel() {

    const navigate = useNavigate();

    const hangleBack = () => {
        navigate("/");
        setTimeout(() => {
            const el = document.getElementById("projects");
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
            }
        }, 100)
    };

  return (
    <nav className=" fixed top-0 left-0 w-35 z-50 text-white p-[1%] " onClick={hangleBack}>
        <button className=' bg-brownOrange/70 w-full py-[10%] px-[20%] rounded-2xl flex items-center gap-2 '><MoveLeft />Back</button>
    </nav>
  )
}
