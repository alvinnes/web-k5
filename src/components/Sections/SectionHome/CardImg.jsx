import { ImageIcon } from "@phosphor-icons/react";
import CardSwap, { Card } from "../../ReactBits/CardSwap/CardSwap";

const CardImg = () => {
  const cardItem = [
    {
      text: "Gallery-1",
      img: "/img/gallery-2.jpg",
    },
    {
      text: "Gallery-2",
      img: "/img/gallery-10.jpg",
    },
    {
      text: "Gallery-3",
      img: "/img/gallery-12.jpg",
    },
  ];
  return (
    <div className="absolute -right-25 -bottom-49">
      <CardSwap
        cardDistance={80}
        verticalDistance={140}
        delay={4000}
        skewAmount={0}
        pauseOnHover={false}
        width={700}
      >
        {cardItem.map((card, index) => (
          <Card
            key={index}
            className="border-solid border-5 text-white overflow-hidden"
          >
            <div className="h-10 border-solid gap-2 border-b-3 bg-slate-900 px-4 flex items-center backdrop-blur-xl border-white">
              <ImageIcon weight="fill" /> {card.text}
            </div>
            <img
              src={card.img}
              alt="foto bersama"
              className="size-full object-cover"
            />
          </Card>
        ))}
      </CardSwap>
    </div>
  );
};

export default CardImg;
