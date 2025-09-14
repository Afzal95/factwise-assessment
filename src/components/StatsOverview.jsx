import React, { useMemo } from "react";

export default function StatsOverview({ employees }) {
  const stats = useMemo(() => {
    const totalEmployees = employees.length;
    const departments = new Set(employees.map((e) => e.department)).size;
    const avgPerformance =
      employees.reduce((acc, e) => acc + (e.performanceRating || 0), 0) /
      totalEmployees;
    const totalProjects = employees.reduce(
      (acc, e) => acc + (e.projectsCompleted || 0),
      0
    );
    const activeCount = employees.filter((e) => e.isActive).length;
    const activeRate = ((activeCount / totalEmployees) * 100).toFixed(0);

    return {
      totalEmployees,
      departments,
      avgPerformance: avgPerformance.toFixed(1),
      totalProjects,
      activeRate
    };
  }, [employees]);

  return (
    <div className="stats-container">
      <div className="stat-card">
        <h4>Total Employees</h4>
        <p className="stat-value">{stats.totalEmployees}</p>
      </div>
      <div className="stat-card">
        <h4>Departments</h4>
        <p className="stat-value">{stats.departments}</p>
      </div>
      <div className="stat-card">
        <h4>Avg Performance</h4>
        <p className="stat-value">{stats.avgPerformance}</p>
      </div>
      <div className="stat-card">
        <h4>Total Projects</h4>
        <p className="stat-value">{stats.totalProjects}</p>
      </div>
      <div className="stat-card">
        <h4>Active Rate</h4>
        <p className="stat-value">{stats.activeRate}%</p>
      </div>
    </div>
  );
}
