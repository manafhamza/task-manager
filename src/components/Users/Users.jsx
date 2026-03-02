import Navbar from "../Utilities/Navbar";
import Sidebar from "../Utilities/Sidebar";
export default function Users () {
    return (
        <div className="flex h-screen bg-gray-100">
        
              <Sidebar page="users" />
            <div className="flex-1 flex flex-col">
            <Navbar title="Users" />
                </div>

            </div>
    );
}