import Masonry from "../../ReactBits/Masonry/Masonry";
import items from "./GalleryItem";

const Gallery = () => {
  return (
    <section
      id="gallery"
      className="w-10/12 flex flex-col items-center my-80 text-white relative mx-auto"
    >
      <div className="w-xl text-center mb-20">
        <h2 className="text-3xl font-semibold mb-4">Gallery</h2>
        <p>
          Galeri ini menjadi awal perjalanan kami. Semoga ke depannya terisi
          dengan momen dan karya penuh makna.
        </p>
      </div>
      <Masonry
        items={items}
        ease="power3.out"
        duration={1}
        stagger={0.1}
        animateFrom="bottom"
        scaleOnHover={true}
        hoverScale={0.95}
        blurToFocus={true}
        colorShiftOnHover={true}
      />
    </section>
  );
};

export default Gallery;
