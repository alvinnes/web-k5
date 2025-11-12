import AnimatedContent from "../ReactBits/AnimatedContent/AnimatedContent";
import navItem from "./NavItem";

const Navbar = () => {
  return (
    <nav className="w-10/12 fixed z-999 top-4 left-1/2 backdrop-blur-2xl -translate-x-1/2 bg-white/10 text-white backdrop-blur-4xl border-solid border-white/40 border-1 rounded-xl py-6 px-[5%] flex justify-between items-center">
      <h3 className="font-semibold text-2xl">KELOMPOK5</h3>
      <ul className="flex gap-8">
        {navItem.map((item, index) => (
          <li key={index}>
            <a href={item.link}>{item.name}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
