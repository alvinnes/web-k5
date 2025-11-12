import Lanyard from "../../ReactBits/Lanyard/Lanyard";
import Animate from "../../UI/Animate";
import RotatingText from "../../ReactBits/RotatingText/RotatingText";
import ButtonCta from "./ButtonCta";
import { XIcon } from "@phosphor-icons/react";
import { useState } from "react";

const About = () => {
  const [isClicked, setisClicked] = useState(false);
  return (
    <section
      id="tentang"
      className="w-11/12 flex justify-around items-center text-white"
    >
      <div className="w-1/2 ">
        <Lanyard position={[0, 0, 14]} fov={16} gravity={[0, -40, 0]} />
      </div>
      <div className="w-xl mt-50">
        <Animate reverse={false}>
          <h2 className="flex items-center gap-4 text-lg mb-4">
            Saya Adalah Orang yang{" "}
            <RotatingText
              texts={["Disiplin", "Leadership", "Team Worker"]}
              mainClassName="px-2 sm:px-2 md:px-3 bg-indigo-500 text-white font-semibold overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg"
              staggerFrom={"last"}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-120%" }}
              staggerDuration={0.025}
              splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
              transition={{ type: "spring", damping: 30, stiffness: 400 }}
              rotationInterval={2000}
            />
          </h2>
        </Animate>
        <Animate reverse={false} delay={0.2}>
          <h2 className="font-bold text-3xl mb-4">Tentang Saya</h2>
        </Animate>
        <Animate reverse={false} delay={0.4}>
          <div className="flex flex-col gap-4 text-sm">
            <p>
              Kami adalah kelompok siswa SMK kelas 11 yang sama-sama tertarik
              pada dunia teknologi, khususnya jaringan dan Internet of Things.
            </p>
            <p>
              Kelompok ini dipimpin oleh Alvin, yang bertanggung jawab di bidang
              Administrasi Infrastruktur Jaringan (AIJ). Bersamanya ada Salsa
              yang fokus pada Administrasi Sistem Jaringan (ASJ), Fahmi yang
              mendalami Teknologi WAN (Wide Area Network) dan Teknologi Layanan
              Jaringan (TLJ), serta Arvan yang mengeksplorasi Internet of Things
              (IOT).
            </p>
            <p>
              Meski kelompok kami masih baru, kami punya semangat besar untuk
              belajar, berinovasi, dan tumbuh bersama. Lewat setiap proyek, kami
              berusaha mengenal lebih dalam dunia teknologi dan mengasah
              kemampuan kami untuk masa depan.
            </p>
          </div>
        </Animate>
        <ButtonCta isClicked={isClicked} setisClicked={setisClicked} />
      </div>
      <div
        className={`w-2xl rounded-md bg-slate-900 h-150 overflow-auto flex flex-col gap-6 p-6 fixed left-1/2 top-1/2 -translate-1/2 ${isClicked ? "opacity-100 mt-0" : "-mt-3 opacity-0"} transition-all duration-400`}
      >
        <h2 className="text-3xl font-semibold">Informasi Lengkap</h2>
        <hr className="w-full border-white" />
        <p>
          Kelompok kami terdiri dari siswa kelas 11 SMK yang berfokus pada
          bidang teknologi jaringan dan pengembangannya. Kami memiliki semangat
          untuk memahami dan menerapkan sistem jaringan secara nyata, mulai dari
          konfigurasi dasar hingga penerapan teknologi tingkat lanjut seperti
          IoT dan komunikasi VoIP.
        </p>
        <p>
          Dalam struktur kerja kami, AIJ (Administrasi Infrastruktur Jaringan)
          berperan sebagai inti dari sistem jaringan. Ia bertanggung jawab atas
          pengaturan MikroTik, termasuk port forwarding, subnetting, konfigurasi
          dasar, WLAN, dan hotspot management. Bagian ini menjadi fondasi utama
          karena tanpa konfigurasi dari AIJ, bidang lain tidak dapat berjalan
          optimal.
        </p>
        <p>
          Selanjutnya, ASJ (Administrasi Sistem Jaringan) bertugas menyiapkan
          dan mengelola sistem Debian di dalam Proxmox. Ia menginstal
          paket-paket penting seperti SSH, Apache, dan ProFTPD. Melalui peran
          ini, SJ memastikan bahwa website kelompok dapat diakses melalui server
          Apache yang sudah dikonfigurasi dengan baik.
        </p>
        <p>
          Kemudian, TLJ (Teknologi Layanan Jaringan) fokus pada pengembangan
          sistem komunikasi berbasis jaringan. Ia menginstal FreePBX di Debian
          yang berjalan di Proxmox dan mengatur sistem VoIP menggunakan aplikasi
          seperti MicroSIP, PortSIP, dan juga IP Phone. Tugas ini memastikan
          komunikasi antar perangkat dan pengguna dapat berjalan lancar melalui
          jaringan yang telah disiapkan.
        </p>
        <p>
          Berikutnya, Tekwan bertugas dalam aspek teknis fisik jaringan, seperti
          crimping kabel, penyetelan access point, dan memastikan koneksi Wi-Fi
          berfungsi dengan baik. Ia menjadi penghubung utama antara konfigurasi
          jaringan dan perangkat keras yang digunakan di lapangan.
        </p>
        <p>
          Terakhir, bidang IoT (Internet of Things) menjadi penutup yang
          menghubungkan seluruh sistem menjadi satu kesatuan yang cerdas dan
          terintegrasi. Melalui IoT, kami berusaha menciptakan solusi yang tidak
          hanya berfungsi, tetapi juga memberikan nilai tambah melalui otomasi
          dan konektivitas antar perangkat.
        </p>
        <p>
          Secara keseluruhan, kerja sama tiap anggota membuat kelompok kami
          mampu memahami bagaimana teknologi jaringan bekerja dari dasar hingga
          penerapan nyata di lingkungan digital. Kami percaya bahwa kolaborasi
          dan rasa ingin tahu adalah kunci untuk terus berkembang di dunia
          teknologi yang dinamis ini.
        </p>
        <span className="absolute right-0 size-8 rounded-full flex justify-center items-center border-solid border-2 cursor-pointer  ">
          <XIcon className="" />
        </span>
      </div>
    </section>
  );
};

export default About;
