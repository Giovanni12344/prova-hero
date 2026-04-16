import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1  justify-center bg-zinc-50 font-sans dark:bg-black w-full">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex gap-10">
          {/* Textos */}
          <div>
            <h1 className="text-white text-[220px] w-300 font-bold ml-10 absolute sm:text-[140px] md:text-[180px] lg:text-[220px]"> No Pain </h1>
            <h1 className="text-white text-[220px] w-300 font-bold mt-50 m-10 absolute sm:text-[140px] md:text-[180px] lg:text-[220px]"> No Gain </h1>

            <h2 className="text-gray-400 m-15 mt-122 w-150 absolute text-1xl sm:w-100 md:w-180 lg:150">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Libero temporibus  <br />
            voluptatem,totam nulla praesentium saepe eum voluptatibus e blablablabla </h2>

            {/* botões */}
            <div className="flex gap-10 ml-15">
              <button className="bg-[#33cf8d] rounded p-3 px-9 font-bold text-white mt-140 w-38 hover:bg-green-700 transition-all sm:mt-160">Saiba mais</button>
              <button className="bg-gray-900 rounded p-3 px-12 py-4 font-bold text-white mt-140 hover:bg-gray-800 transition-all sm:mt-160">Planos</button>
            </div>
          </div>

          {/* BANNER */}
         
          <Image
            className="ml-70 -mt-30 h-237 sm:h-130  md:h-130 lg:h-237"
            src="/hero (1).png"
            alt="hero"
            width={1000}
            height={1}
            priority
          />
        </div>
      </main>
    </div>
  );
}
