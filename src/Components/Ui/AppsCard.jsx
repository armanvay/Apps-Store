import React from 'react';
import { Link } from 'react-router';

const AppsCard = ({app}) => {
    return (
      <Link to={`/apps/${app.id}`} className=" rounded-2xl border bg-white p-5  cursor-pointer shadow-md">
        <img
          src={app.image}
          alt={app.title}
          className="w-24 h-24 mx-auto object-contain"
        />

        <div className="mt-4">
          <h2 className="text-xl font-bold">{app.title}</h2>
          <p className="text-sm text-gray-500">{app.companyName}</p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="rounded-lg bg-green-100 px-3 py-1 text-sm font-semibold text-green-600">
            ↓ {app.downloads}
          </span>

          <span className="rounded-lg bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-500">
            ⭐ {app.ratingAvg}
          </span>
        </div>
      </Link>
    );
};

export default AppsCard;