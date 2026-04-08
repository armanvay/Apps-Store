// import React, { useEffect, useState } from 'react';
import AppsCard from "../Ui/AppsCard";
import { HashLoader } from "react-spinners";
import { Link } from "react-router";
import UseApps from "../../Hooks/UseApps";

// const appsPromise =fetch("/data.json").then(res =>res.json())

const Trending = () => {
  // const apps = use(appsPromise); 1-sytam

  // sytam 2

  const { apps, loading } = UseApps();

  //    const [apps, setApps] = useState([]);
  //    const [loading, setLoading] = useState(true);

  //    useEffect(() => {
  //      const fetchData = async () => {
  //        const res = await fetch("/data.json");
  //        const data = await res.json();
  //        console.log(data);

  //        setTimeout(() => {
  //          setApps(data);
  //          setLoading(false);
  //        }, 3500);
  //      };

  //      fetchData();
  //    }, []);

  return (
    <div className="container mx-auto">
      <div className="text-center">
        <h2 className="font-bold text-4xl "> Trending Apps</h2>
        <p className="text-gray-500">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptas,
          quod!
        </p>
        <p className="font-bold">Total Apps :{apps.length}</p>
      </div>
      {loading ? (
        <div className="flex justify-center mt-20 items-center">
          <HashLoader color="#ad46ff" />
        </div>
      ) : (
        <div className="grid md:grid-cols-4 gap-5 container mx-auto my-20 cursor-pointer">
          {apps.slice(0, 9).map((app, i) => {
            return <AppsCard app={app} key={i}></AppsCard>;
          })}
        </div>
      )}
      <div className="flex justify-center mt-4">
        <Link to={"/apps"}>
          <button className="btn bg-purple-500 font-bold text-purple-100">
            All View
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Trending;
