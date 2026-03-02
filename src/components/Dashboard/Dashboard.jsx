import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";
import { Line } from "react-chartjs-2";
import TaskGrid from "./TaksGrid";
import Sidebar from "../Utilities/Sidebar";
import Cards from "./Cards";
import Navbar from "../Utilities/Navbar";
// import ActivityItem from ".";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const chartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Visitors",
        data: [120, 190, 300, 250, 220, 400],
        tension: 0.4
      }
    ]
  };

  return (
    <div className="flex h-screen bg-gray-100">

      <Sidebar page="dashboard" />

      {/* Main */}
      <div className="flex-1 flex flex-col">

        <Navbar title="Dashboard" />

        {/* Content */}
        <main className="p-6 space-y-6 overflow-y-auto">

         <Cards />

          {/* Chart + Activity */}
          {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            <div className="bg-white p-6 rounded-xl shadow lg:col-span-2">
              <h3 className="text-lg font-semibold mb-4">
                Traffic Overview
              </h3>
              <Line data={chartData} />
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-lg font-semibold mb-4">
                Recent Activity
              </h3>

              <div className="space-y-4 text-sm">
                <ActivityItem text="New user registered" time="2m" />
                <ActivityItem text="Payment received" time="10m" />
                <ActivityItem text="Server updated" time="1h" />
                <ActivityItem text="New order placed" time="3h" />
              </div>
            </div>

          </div> */}

          <TaskGrid />

        </main>
      </div>
    </div>
  );
}


