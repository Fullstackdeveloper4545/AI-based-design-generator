import Image from "next/image";

export default function RightSidebar() {
  return (
    <aside
      className="fixed top-9 right-5 z-10 flex flex-col items-center justify-start p-6 bg-white shadow-md"
      style={{
        width: "415px",
        height: "628px",
        border: "4px solid #F5F5F5",
        borderRadius: "20px",
      }}
    >
      <div className="flex items-start w-full gap-6">
        <Image
          src="/phone.png"
          alt="Phone Mockup"
          width={150}
          height={300}
          className="rounded-lg shadow-md"
        />
        <div className="text-left flex-1" style={{ fontSize: "16px" }}>
          <div className="mt-4">
            <p className="font-semibold text-[#2C2C2C]">Features:</p>
            <p className="font-semibold" style={{ color: "#384696" }}>
              32
            </p>
          </div>
          <div className="mt-4">
            <p className="font-semibold text-[#2C2C2C]">Estimated Duration:</p>
            <p className="font-semibold" style={{ color: "#384696" }}>
              10 weeks
            </p>
          </div>
          {/* <div className="mt-4">
            <p className="font-semibold text-[#2C2C2C]">
              Estimated Delivery Date:
            </p>
            <p className="font-semibold" style={{ color: "#384696" }}>
              Oct 28, 2024
            </p>
          </div> */}
        </div>
      </div>

      <div className="w-full mt-10 text-left">
        <h2 className="mb-4 text-lg font-semibold text-black">
          Estimated:
        </h2>
        <div className="text-sm text-gray-500 space-y-2">
          <div className="flex justify-between">
            <span>Features:</span>
            <span>$ 20.000</span>
          </div>
          <div className="flex justify-between">
            <span>Customization:</span>
            <span>$ 18.000</span>
          </div>
          <div className="flex justify-between">
            <span>Studio One (12 months):</span>
            <span>$ 10.241.61</span>
          </div>
          <div className="my-4 border-t border-gray-300"></div>
          <div className="flex justify-between text-lg font-bold text-black">
            <span>Total Cost:</span>
            <span>$ 51.208.03</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
