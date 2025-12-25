import Banner from "@/components/home/Banner";
import CareServices from "@/components/home/CareServices";


import Image from "next/image";

export default function Home() {
  return (
    <div className="space-y-20">
      <section>
        <Banner></Banner>
      </section>
      <section>
        <CareServices></CareServices>
      </section>
    </div>
  );
}
