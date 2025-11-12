import ElectricBorder from "../../ReactBits/ElectricBorder/ElectricBorder";
import Animate from "../../UI/Animate";
import medsosItem from "../../UI/MedsosItem";

const ButtonCta = ({ isClicked, setisClicked }) => {
  return (
    <Animate reverse={false} delay={0.5}>
      <div className="flex items-center gap-6 mt-6">
        <ElectricBorder
          color="#7df9ff"
          speed={1}
          chaos={0.6}
          className="bg-black py-3 px-6 w-fit text-center"
          thickness={2}
        >
          <button
            onClick={() => setisClicked(!isClicked)}
            className="cursor-pointer"
          >
            Baca Selengkapnya
          </button>
        </ElectricBorder>
        {medsosItem.map((item, index) => (
          <a
            key={index}
            href={item.link}
            className="hover:-translate-y-1 transition-all duration-400"
          >
            {item.icon}
          </a>
        ))}
      </div>
    </Animate>
  );
};

export default ButtonCta;
