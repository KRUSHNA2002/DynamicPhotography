import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const AdminDashboard = () => {
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [newJoinings, setNewJoinings] = useState(0);
  const [recentEmployees, setRecentEmployees] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [removedNotifications, setRemovedNotifications] = useState([]);
  const [availableYears, setAvailableYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState(null);

  const user = JSON.parse(localStorage.getItem("auth_user"));
  const role = user?.role || "staff";

  const API_URL = "http://localhost:5000/api/employees/allemployees";

  /* ================= LOAD REMOVED NOTIFICATIONS ================= */
  useEffect(() => {
    setRemovedNotifications(
      JSON.parse(localStorage.getItem("removed_notifications") || "[]")
    );
  }, []);

  /* ================= FETCH DASHBOARD DATA ================= */
  useEffect(() => {
    if (role === "admin") fetchDashboardData();
  }, [role, selectedYear]);

  const fetchDashboardData = async () => {
    try {
      const res = await fetch(API_URL);
      const result = await res.json();
      if (!result.success) return;

      const employees = result.data;

      setTotalEmployees(employees.length);

      const now = new Date();
      setNewJoinings(
        employees.filter(emp => {
          if (!emp.dateOfJoining) return false;
          const d = new Date(emp.dateOfJoining);
          return d.getMonth() === now.getMonth() &&
                 d.getFullYear() === now.getFullYear();
        }).length
      );

      setRecentEmployees(
        [...employees]
          .filter(emp => emp.dateOfJoining)
          .sort((a, b) => new Date(b.dateOfJoining) - new Date(a.dateOfJoining))
          .slice(0, 5)
      );

      const years = [...new Set(
        employees
          .filter(e => e.dateOfJoining)
          .map(e => new Date(e.dateOfJoining).getFullYear())
      )].sort((a, b) => b - a);

      setAvailableYears(years);
      const year = selectedYear ?? years[0];
      setSelectedYear(year);

      const monthMap = Array(12).fill(0);
      employees.forEach(emp => {
        if (!emp.dateOfJoining) return;
        const d = new Date(emp.dateOfJoining);
        if (d.getFullYear() === year) monthMap[d.getMonth()]++;
      });

      setMonthlyData(
        monthMap.map((count, i) => ({
          month: new Date(0, i).toLocaleString("en", { month: "short" }),
          employees: count,
        }))
      );
    } catch (err) {
      console.error("Dashboard error", err);
    }
  };

  const removeNotification = id => {
    const updated = [...removedNotifications, id];
    setRemovedNotifications(updated);
    localStorage.setItem("removed_notifications", JSON.stringify(updated));
  };

  /* ================= UI ================= */
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-6">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Welcome back, <span className="font-medium">{user?.username}</span>
        </p>
      </div>

      {role !== "admin" ? (
        <AccessDenied />
      ) : (
        <>
          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard
              title="Total Employees"
              value={totalEmployees}
              variant="blue"
            />
            <StatCard
              title="New Joinings (This Month)"
              value={newJoinings}
              variant="green"
            />
          </div>

          {/* CHART */}
          <Card>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">
                Employee Joining – {selectedYear}
              </h3>
              <select
                value={selectedYear || ""}
                onChange={e => setSelectedYear(Number(e.target.value))}
                className="border rounded-lg px-3 py-1 text-sm"
              >
                {availableYears.map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={monthlyData}>
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="employees" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* NOTIFICATIONS */}
          <Card>
            <h3 className="text-lg font-semibold mb-4">
              Recent Notifications
            </h3>

            {recentEmployees.filter(e => !removedNotifications.includes(e._id)).length === 0 ? (
              <p className="text-gray-500">No recent activity</p>
            ) : (
              <ul className="space-y-3">
                {recentEmployees
                  .filter(e => !removedNotifications.includes(e._id))
                  .map(emp => (
                    <li
                      key={emp._id}
                      className="flex justify-between items-center bg-slate-50 rounded-lg p-3"
                    >
                      <span className="text-sm">
                        🆕 <strong>{emp.firstName} {emp.lastName}</strong> joined
                      </span>
                      <button
                        onClick={() => removeNotification(emp._id)}
                        className="text-xs text-red-500 hover:underline"
                      >
                        Dismiss
                      </button>
                    </li>
                  ))}
              </ul>
            )}
          </Card>
        </>
      )}
    </section>
  );
};

/* ================= REUSABLE COMPONENTS ================= */

const Card = ({ children }) => (
  <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
    {children}
  </div>
);

const StatCard = ({ title, value, variant }) => {
  const styles = {
    blue: "from-blue-500 to-blue-600",
    green: "from-emerald-500 to-emerald-600",
  };

  return (
    <div className={`rounded-2xl p-6 text-white bg-gradient-to-r ${styles[variant]} shadow`}>
      <p className="text-sm opacity-90">{title}</p>
      <h2 className="text-4xl font-bold mt-2">{value}</h2>
    </div>
  );
};

const AccessDenied = () => (
  <div className="bg-white rounded-xl p-6 shadow">
    <h3 className="text-lg font-semibold text-red-600">
      Access Restricted
    </h3>
    <p className="text-sm text-gray-500 mt-1">
      You do not have permission to view this page.
    </p>
  </div>
);

export default AdminDashboard;
