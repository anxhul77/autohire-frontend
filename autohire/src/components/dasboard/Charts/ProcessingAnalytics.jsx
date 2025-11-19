export default function ProcessingAnalyticsChart() {
  const data = [
    { day: "Mon", height: 120 },
    { day: "Tue", height: 180 },
    { day: "Wed", height: 90 },
    { day: "Thu", height: 200 },
    { day: "Fri", height: 150 },
    { day: "Sat", height: 110 },
    { day: "Sun", height: 80 },
  ];

  return (
    <div className="dashboard-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Processing Analytics</h3>

        <div className="flex space-x-2">
          <button className="text-gray-400 hover:text-white px-3 py-1 rounded-lg text-sm">
            7D
          </button>
          <button className="btn-primary px-3 py-1 rounded-lg text-sm">30D</button>
          <button className="text-gray-400 hover:text-white px-3 py-1 rounded-lg text-sm">
            90D
          </button>
        </div>
      </div>

      <div className="h-64 flex items-end justify-between space-x-2">
        {data.map((item) => (
          <div key={item.day} className="flex flex-col items-center">
            <div
              className="w-8 bg-gradient-to-t from-blue-500 to-purple-600 rounded-t-lg mb-2"
              style={{ height: item.height }}
            />
            <span className="text-xs text-gray-400">{item.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
