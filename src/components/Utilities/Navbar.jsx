export default function Navbar({title}) {
    return (
        <>
        {/* Navbar */}
                <header className="bg-white shadow-sm p-4 flex justify-between items-center">
                  <h1 className="text-xl font-semibold">{title}</h1>
        
                  <div className="flex items-center gap-4">
                    <input
                      type="text"
                      placeholder="Search..."
                      className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring"
                    />
                    <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                  </div>
                </header>
        </>
    );
}