export default function SkillsDistribution() {
  const skills = [
    { name: "React.js", percent: 85, gradient: "from-blue-500 to-purple-600" },
    { name: "Python", percent: 78, gradient: "from-green-500 to-teal-600" },
    { name: "Node.js", percent: 72, gradient: "from-purple-500 to-pink-600" },
    { name: "AWS", percent: 65, gradient: "from-orange-500 to-red-600" },
    { name: "Docker", percent: 58, gradient: "from-cyan-500 to-blue-600" },
  ];

  return (
    <div className="dashboard-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Top Skills</h3>
      </div>

      <div className="space-y-4">
        {skills.map((s) => (
          <div key={s.name} className="flex items-center justify-between">
            <div className="flex items-center">
              <div className={`w-3 h-3 bg-gradient-to-r ${s.gradient} rounded-full mr-3`} />
              <span className="text-white font-medium">{s.name}</span>
            </div>

            <div className="flex items-center">
              <div className="w-24 h-2 bg-gray-700 rounded-full mr-3">
                <div
                  className={`h-full bg-gradient-to-r ${s.gradient} rounded-full`}
                  style={{ width: `${s.percent}%` }}
                />
              </div>
              <span className="text-gray-400 text-sm">{s.percent}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
