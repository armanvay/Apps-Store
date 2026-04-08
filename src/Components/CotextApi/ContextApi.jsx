import React, { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const IntalledAppsContext = createContext();

 const ContextApi = ({ children }) => {
    const [ installedApps, setinstalledApps] = useState([]);


  const data = {
  installedApps,
  setinstalledApps,

  };

  return (
    <IntalledAppsContext.Provider value={data}>
      {children}
    </IntalledAppsContext.Provider>
  );
};

export default ContextApi;