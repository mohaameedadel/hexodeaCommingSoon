import Image from "next/image";

export default function CommingSoon() {
  return (
    <div className="home-bg h-screen w-screen overflow-hidden absolute top-0 left-0 flex flex-col items-center justify-center">
      <div className="absolute container-wrapper w-[300px] h-[300px] lg:w-[600px] lg:h-[600px]">
        <Image
          src="/Container.svg"
          alt="Container"
          fill
          className="object-contain"
        />
        <div className="orbit-wrapper absolute inset-0 flex justify-center items-center">
          <div className="orbit">
            <div className="orbiting-hexagon w-[200px] h-[200px] lg:w-[640px] lg:h-[640px]">
              <Image
                src="/OrbitingHexagon.svg"
                alt="Orbiting Hexagon"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="px-4">
        <h1 className="home-title text-center text-5xl md:text-7xl lg:text-9xl text-white mb-6">
          HEXODEA
        </h1>
        <p className="body-text text-sm md:text-lg lg:text-xl text-center text-[#8E8E8E]">
          Something Innovative is Coming Soon...
        </p>
      </div>
    </div>
  );
}
