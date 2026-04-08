import React from 'react';

const Stats = () => {
    return (
      <section className="bg-[#8B5CF6] text-white py-16 px-6">
        <div className="container mx-auto text-center">
          {/* Section Heading */}
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Trusted By Millions, Built For You
          </h2>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Total Downloads */}
            <div className="flex flex-col items-center">
              <p className="text-sm font-medium opacity-80 uppercase tracking-wide">
                Total Downloads
              </p>
              <h3 className="text-5xl font-extrabold my-2">29.6M</h3>
              <p className="text-xs font-light opacity-70">
                21% More Than Last Month
              </p>
            </div>

            {/* Total Reviews */}
            <div className="flex flex-col items-center border-y md:border-y-0 md:border-x border-white/20 py-8 md:py-0">
              <p className="text-sm font-medium opacity-80 uppercase tracking-wide">
                Total Reviews
              </p>
              <h3 className="text-5xl font-extrabold my-2">906K</h3>
              <p className="text-xs font-light opacity-70">
                46% More Than Last Month
              </p>
            </div>

            {/* Active Apps */}
            <div className="flex flex-col items-center">
              <p className="text-sm font-medium opacity-80 uppercase tracking-wide">
                Active Apps
              </p>
              <h3 className="text-5xl font-extrabold my-2">132+</h3>
              <p className="text-xs font-light opacity-70">
                31 More Will Launch
              </p>
            </div>
          </div>
        </div>
      </section>
    );
};

export default Stats;