import React, { useContext } from 'react';
import { Legend, Pie, PieChart, Tooltip } from 'recharts';
import { IntalledAppsContext } from '../CotextApi/ContextApi';
import UseApps from '../../Hooks/UseApps';







const Dasbord = () => {
    const { installedApps } = useContext(IntalledAppsContext);
      const { apps} = UseApps();

      const unnstalled =apps.length -installedApps-length
    
    const data = [
      { name: "Installed", value: installedApps.length, fill: "#0088FE" },
      { name: "Unnstalled", value: unnstalled, fill: "#FF8042" },
    ];
    return (
      <div className="flex flex-col justify-center items-center mt-10 max-w-5xl mx-auto border-gray-400 shadow">
        <h1 className='font-bold text-3xl mb-10 '>Installed and Unnstalled Apps</h1>
        <PieChart
          style={{
            width: "50%",
            height:"50%",
            maxWidth: "300px",
            maxHeight: "80vh",
            aspectRatio: 1,
            margin:"auto"
          }}
          responsive
        >
          <Pie
            data={data}
            innerRadius="80%"
            outerRadius="100%"
            // Corner radius is the rounded edge of each pie slice
            cornerRadius="50%"
            fill="#8884d8"
            // padding angle is the gap between each pie slice
            paddingAngle={5}
            dataKey="value"
            isAnimationActive={true}
          />
          <Legend></Legend>
          <Tooltip></Tooltip>
        </PieChart>
      </div>
    );
};

export default Dasbord;