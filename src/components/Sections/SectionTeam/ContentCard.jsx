import medsosItem from "../../UI/MedsosItem";

const ContentCard = ({ card }) => {
  return (
    <div className="w-70 h-115 p-2 relative group flex flex-col justify-between">
      <span className="py-1.5 shadow-sm px-4 text-[0.8em] w-fit rounded-full bg-white/5 backdrop-blur-lg ">
        {card.position}
      </span>
      <img
        src="/img/foto.png"
        alt="foto profile"
        className="w-full h-60 grayscale-80 group-hover:grayscale-0 transition-all duration-500 cursor-pointer object-cover object-top"
      />
      <div className="flex gap-4 my-3 justify-center absolute left-1/2 -translate-x-1/2 bottom-35 group-hover:bottom-35 group-hover:opacity-100 transition-all duration-300 opacity-0">
        {medsosItem.map((item, index) => (
          <a
            key={index}
            href={item.link}
            className="bg-slate-800 flex size-9 justify-center transition-all duration-300 hover:-translate-y-1 items-center  rounded-full p-1.5"
          >
            {item.icon}
          </a>
        ))}
      </div>
      <h3 className="text-xl font-bold mt-3">{card.name}.</h3>
      <p className="font-light text-sm -mt-3">{card.role}</p>
      <button className="text-[#1d1d1d] bg-white cursor-pointer rounded-md py-3 mt-5 px-4 w-full">
        Kunjungi
      </button>
    </div>
  );
};

export default ContentCard;
