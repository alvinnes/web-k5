import ElectricBorder from "../../ReactBits/ElectricBorder/ElectricBorder";
import ContentCard from "./ContentCard";
import members from "../../UI/Members";
import Animate from "../../UI/Animate";

const Team = () => {
  return (
    <section className="w-11/12 flex flex-col items-center text-white mx-auto my-50">
      <div className="w-xl text-center">
        <h2 className="text-3xl font-semibold">Tim Saya</h2>
        <p className="mt-6">
          Kami adalah tim baru yang siap tumbuh bersama. Setiap anggota membawa
          peran unik untuk membangun fondasi awal yang kuat.
        </p>
      </div>
      <div className="w-11/12 flex flex-wrap justify-center items-center mt-25 gap-x-60 gap-y-15">
        {members.map((card, index) => (
          <Animate delay={`0.${index}`} direction="vertical" key={index}>
            <ElectricBorder
              color="#1e90ff"
              speed={1}
              chaos={0.6}
              className="bg-black py-3 px-6 text-center"
              thickness={3}
            >
              <ContentCard card={card} />
            </ElectricBorder>
          </Animate>
        ))}
      </div>
    </section>
  );
};

export default Team;
