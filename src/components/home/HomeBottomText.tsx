import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font2] mb-3 overflow-hidden h-[6.2vw] flex w-[65vw] mx-auto items-center justify-center gap-6">
      <Link 
        className="text-[6.5vw]  text-center p-2 w-[33vw] flex items-center justify-center h-full border-3 border-white rounded-full uppercase hover:text-lime-300 hover:border-lime-300"
        to="/projects"
      >
        <span className="text-center mt-5">Projets</span>
      </Link>
      <Link
        className="text-[6.5vw] text-center w-[31vw] p-2 flex items-center justify-center h-full border-3 border-white rounded-full uppercase hover:text-lime-300 hover:border-lime-300"
        to="/agence"
      >
        <span className="text-center mt-5">Agence</span>
      </Link>
    </div>
  );
};

export default HomeBottomText;
