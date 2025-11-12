import Navbar from "./Navbar/Navbar";
import Animate from "./UI/Animate";
import Lanyard from "./ReactBits/Lanyard/Lanyard";
import ElectricBorder from "./ReactBits/ElectricBorder/ElectricBorder";
import RotatingText from "./ReactBits/RotatingText/RotatingText";
import Home from "./Sections/SectionHome/Home";
import medsosItem from "./UI/MedsosItem";
import Team from "./Sections/SectionTeam/Team";
import Masonry from "./ReactBits/Masonry/Masonry";
import Gallery from "./Sections/SectionGallery/Gallery";
import About from "./Sections/SectionAbout/About";

const HomePage = () => {
  return (
    <main>
      <Navbar />
      <Home />
      <About />
      <Team />
      <Gallery />
      {/* <footer className="w-full bg-slate-900 py-10 text-white flex justify-center items-center">
        All Rights Reserved. © 2025 Alvinnes
      </footer> */}
    </main>
  );
};

export default HomePage;
