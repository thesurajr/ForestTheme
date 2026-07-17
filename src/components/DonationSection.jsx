import donationData from "../data/donationData";
import DonationCard from "./DonateCard";


function DonationSection() {
  return (
    <section className="w-[80%] mx-auto lg:py-24 py-2">
      <div className=" mb-4 lg:mb-12">
        <h1 className='text-lg lg:text-4xl font-bold'>Our Recent Causes</h1>
        <div className="flex items-center mt-2 lg:mt-5">
          <div className="w-12 h-[3px] bg-green-500"></div>
          <div className="flex gap-1 ml-2">
            <div className="w-2 h-[3px] bg-green-300"></div>
            <div className="w-2 h-[3px] bg-green-300"></div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 lg:gap-8 gap-4">

        {donationData.map((item) => (
          <DonationCard
            key={item.id}
            item={item}
          />
        ))}

      </div>

    </section>
  );
}

export default DonationSection;