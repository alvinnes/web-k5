import BlurText from "../../ReactBits/BlurText/BlurText";
import ElectricBorder from "../../ReactBits/ElectricBorder/ElectricBorder";
import StarBorder from "../../ReactBits/StarBorder/StarBorder";
import TextType from "../../ReactBits/TextType/TextType";
import Animate from "../../UI/Animate";

const TextHome = () => {
  return (
    <div className="w-3xl text-white ">
      <Animate delay={0.2}>
        <h2 className="flex items-center gap-2 text-xl mb-3 ml-1">
          Saya Seorang{" "}
          <TextType
            text={["Web Developer", "Web Designer"]}
            typingSpeed={100}
            pauseDuration={1500}
            deletingSpeed={80}
            showCursor={true}
            cursorCharacter="|"
            className="text-2xl font-semibold"
          />
        </h2>
      </Animate>
      <BlurText
        text="Hi Saya Alvinnes"
        delay={150}
        animateBy="words"
        direction="top"
        className="text-7xl mb-8 font-bold"
      />
      <Animate>
        <p className="font-light text-sm w-xl leading-6">
          Selamat datang di halaman resmi kelompok kami! Kami adalah tim baru
          yang dibentuk dengan semangat untuk belajar, berkolaborasi, dan tumbuh
          bersama. Meskipun perjalanan kami baru dimulai, kami berkomitmen untuk
          menciptakan pengalaman dan karya yang bermakna. Melalui halaman ini,
          kami ingin memperkenalkan siapa kami, tujuan yang kami bangun, serta
          langkah-langkah awal yang sedang kami tempuh menuju keberhasilan
          bersama.
        </p>
      </Animate>
      <ButtonCta />
    </div>
  );
};

const ButtonCta = () => {
  return (
    <Animate delay={0.4}>
      <div className="mt-6 flex w-sm gap-4">
        <StarBorder
          as="div"
          color="#ffffff50"
          speed="3s"
          className="star-movement-top rounded-sm bg-indigo-950 "
        >
          <button className="sm:text-md cursor-pointer px-6 py-2.5 text-sm shadow-md">
            <a href="#tentangt">Tentang Saya</a>
          </button>
        </StarBorder>
        <ElectricBorder
          color="#7df9ff"
          speed={1}
          chaos={0.6}
          className="bg-black py-3 px-6"
          thickness={2}
        >
          <button>
            <a href="#tim">Tim Saya</a>
          </button>
        </ElectricBorder>
      </div>
    </Animate>
  );
};

export default TextHome;
