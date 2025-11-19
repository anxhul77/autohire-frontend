export default function StatsCard({ icon, gradient, percent, value, label, bar }) {
  return (
    <div className="stat-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${gradient}`}>
          {icon}
        </div>
        <span className="text-green-400 text-sm font-semibold">{percent}</span>
      </div>

      <h3 className="text-2xl lg:text-3xl font-bold text-white mb-1">{value}</h3>
      <p className="text-gray-400 text-sm">{label}</p>

      <div className="h-2 bg-gray-700 rounded-full mt-3">
        <div className="progress-fill h-2 bg-white rounded-full" style={{ width: bar }}></div>
      </div>
    </div>
  );
}
