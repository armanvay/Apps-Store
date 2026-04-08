import { useContext } from "react";
import { IntalledAppsContext } from "../../Components/CotextApi/ContextApi";
import { toast } from "react-toastify";
import notFoundImg from '../../assets/App-Error.png'
import { Link } from "react-router";



const InstallPage = () => {

  // constext api 
    const { installedApps, setinstalledApps } = useContext(IntalledAppsContext);
 


    const handelUninstall = (app) => {
      // console.log(app,"this app untiall")
      const restApps =installedApps.filter(iApps =>iApps.id  != app.id)
      // console.log(restApps,"rastApss")
      setinstalledApps(restApps);
      toast.warning(`${app.title} Has bin Uninstall `);
    };


  return (
    <>
      {installedApps.length == 0 ? (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
          <div className="flex justify-center items-center mb-8">
            <img
              src={notFoundImg}
              alt="Illustration of a mischievous cat chewing on a power cord for a laptop, causing an app not found error"
              className="max-w-xs md:max-w-sm"
            />
          </div>

          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#111827] mb-3">
              OPPS!! APP NOT FOUND
            </h1>

            <p className="text-sm md:text-base text-[#6B7280] max-w-lg mx-auto mb-8">
              The App you are requesting is not found on our system. Please try
              another app.
            </p>

            <Link to={"/"} className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-medium py-3 px-8 rounded-md transition-colors text-base">
              Go Back!
            </Link>
          </div>
        </div>
      ) : (
        <div>
          <div className="text-center mt-10">
            <h2 className="text-5xl font-bold">Your Installed Apps</h2>

            <p className="font-semibold mt-2 text-gray-500">
              Explore All Trending Apps on the Market developed by us
            </p>
          </div>

          <div className="max-w-5xl mx-auto bg-base-200 p-20 shadow mt-10">
            {installedApps.map((app, i) => {
              return (
                <div
                  app={app}
                  key={i}
                  className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-4"
                >
                  {/* Left Side: Image and Info */}
                  <div className="flex items-center gap-4">
                    {/* App Image with alt text */}
                    <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden">
                      <img
                        src={app.image}
                        alt={`Icon of ${app.title}`}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* App Details */}
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">
                        {app.title}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                        <span className="flex items-center gap-1">
                          <i className="fa-solid fa-download"></i>{" "}
                          {app.downloads}
                        </span>
                        <span className="flex items-center gap-1">
                          <i className="fa-solid fa-star text-orange-400"></i>{" "}
                          {app.ratingAvg}
                        </span>
                        <span>{app.size} MB</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Uninstall Button */}
                  <div>
                    <button
                      onClick={() => handelUninstall(app)}
                      className="bg-[#00D991] hover:bg-[#00c282] text-white font-semibold py-2 px-6 rounded-lg transition-colors"
                    >
                      Uninstall
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default InstallPage;


;