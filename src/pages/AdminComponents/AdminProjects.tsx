import { useEffect } from "react";
import { fetchProject, selectProject } from "../features/projectSlice";
import { useAppDispatch, useAppSelector } from "../../app/hooks";

export default function AdminProjects() {

    const dispatch = useAppDispatch();
    const projectData = useAppSelector(selectProject);

    useEffect(() => {
        dispatch(fetchProject())
    }, [dispatch]);

    console.log("project data:", projectData);
    

  return (
    <div className=' bg-darkGray text-lightGray '>
        <div className=' flex items-center justify-between px-[2%] py-[1%] '>
            <h1 className=' text-3xl '>Project Details</h1>
            <div className=' flex gap-3 '>
                <button className=' bg-brownOrange text-white px-4 py-2 rounded-md '>Add New Project</button>
                <button className=' bg-brownOrange text-white px-4 py-2 rounded-md '>Delete Project</button>
            </div>
        </div>
        <div className=" flex items-center justify-between px-[2%] py-[1%] ">
            {Array.isArray(projectData) && projectData.map((project: { id: string | number; name: string }) => {
                return (
                    <div key={project.id}>
                        <h2>{project.name}</h2>
                        <p>{project.id}</p>
                    </div>
                );
            })}
        </div>
    </div>
  )
}
