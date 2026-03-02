import Navbar from "../Utilities/Navbar";
import Sidebar from "../Utilities/Sidebar";
export default function Settings () {
    return (
        <div className="flex h-screen bg-gray-100">
        
              <Sidebar page="settings" />
            <div className="flex-1 flex flex-col">
            <Navbar title="Settings" />
                </div>

            </div>
    );
}