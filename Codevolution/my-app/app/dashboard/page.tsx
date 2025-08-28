import React from "react";
import LineChart from "./line-chart";

const Dashboard = () => {
  return (
    <>
      <div>
        <h1 className="text-4xl font-bold">Dashboard</h1>
        <h2 className="text-2xl font-bold">
          <LineChart />
        </h2>
      </div>
    </>
  );
};

export default Dashboard;
