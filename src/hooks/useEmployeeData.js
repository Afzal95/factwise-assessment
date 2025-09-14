import { useEffect, useState } from "react";
import employeesData from "../data/employees.json";

export function useEmployeeData() {
  const [loading, setLoading] = useState(true);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setEmployees(employeesData.employees || []);
      setLoading(false);
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  return { loading, employees };
}
