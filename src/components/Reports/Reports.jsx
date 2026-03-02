import Navbar from "../Utilities/Navbar";
import Sidebar from "../Utilities/Sidebar";
export default function Reports () {
    return (
        <div className="flex h-screen bg-gray-100">
        
              <Sidebar page="reports" />
            <div className="flex-1 flex flex-col">
            <Navbar title="Reports" />
                </div>

            </div>
    );
}