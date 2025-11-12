import Squares from "../../ReactBits/Squares/Squares";
import CardImg from "./CardImg";
import TextHome from "./TextHome";

const Home = () => {
  return (
    <section
      id="beranda"
      className="w-full h-screen relative flex justify-center items-center overflow-hidden"
    >
      <Squares
        speed={0.5}
        squareSize={100}
        direction="diagonal" // up, down, left, right, diagonal
        borderColor="#ffffff50"
        hoverFillColor="#222"
        className="size-full flex justify-between"
      />
      <div className="w-10/12 justify-between flex items-center absolute">
        <TextHome />
        <CardImg />
      </div>
    </section>
  );
};

export default Home;
