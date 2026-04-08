import { HashLoader } from "react-spinners";
import AppsCard from "../../Components/Ui/AppsCard";
import UseApps from "../../Hooks/UseApps";

const Apps = () => {
  const { apps, loading } = UseApps();

  // sytam 2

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
    <div>
      <div className="text-center">
        <h2 className="font-bold text-4xl ">
          {" "}
          All <span className="text-purple-500">Apps</span>
        </h2>
        <p className="text-gray-500">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptas,
          quod!
        </p>
      </div>
      {loading ? (
        <div className="flex justify-center mt-20 items-center">
          <HashLoader color="#ad46ff" />
        </div>
      ) : (
        <div className="grid md:grid-cols-4 gap-5 container mx-auto my-20">
          {apps.map((app, i) => {
            return <AppsCard app={app} key={i}></AppsCard>;
          })}
        </div>
      )}
    </div>
  );
};

export default Apps;
