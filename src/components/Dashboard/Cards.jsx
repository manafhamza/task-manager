import StatCard from "./StatCard"

export default function Cards () {
    return (
        <>
             {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="Revenue" value="$48,320" />
            <StatCard title="Users" value="12,540" />
            <StatCard title="Orders" value="1,245" />
            <StatCard title="Growth" value="+18%" />
          </div>
        </>
    );
}