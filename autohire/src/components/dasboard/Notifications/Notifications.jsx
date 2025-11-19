export default function Notifications() {
  const items = [
    {
      color: "bg-blue-500",
      title: "New batch processed",
      subtitle: "247 resumes analyzed",
      time: "2 minutes ago",
    },
    {
      color: "bg-green-500",
      title: "High match found",
      subtitle: "Sarah Johnson - 92% match",
      time: "5 minutes ago",
    },
    {
      color: "bg-purple-500",
      title: "AI model updated",
      subtitle: "Accuracy improved to 94.2%",
      time: "1 hour ago",
    },
  ];

  return (
    <div className="dashboard-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-white">Notifications</h3>
        <span className="notification-dot">3</span>
      </div>

      <div className="space-y-4">
        {items.map((n, idx) => (
          <div key={idx} className="flex items-start">
            <div className={`w-2 h-2 ${n.color} rounded-full mt-2 mr-3 animate-pulse-slow`} />
            <div>
              <p className="text-white text-sm font-medium">{n.title}</p>
              <p className="text-gray-400 text-xs">{n.subtitle}</p>
              <p className="text-gray-500 text-xs">{n.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
