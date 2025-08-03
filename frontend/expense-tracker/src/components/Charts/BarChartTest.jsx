import React from "react";
import CustomBarChart from "../components/Charts/CustomBarChart"; // ajuste o caminho conforme seu projeto

const mockData = [
  { category: "Salary", amount: 2000 },
  { category: "Freelance", amount: 1500 },
  { category: "Investments", amount: 800 },
];

const BarChartTest = () => {
  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Teste do Gráfico</h2>
      <CustomBarChart data={mockData} />
    </div>
  );
};

export default BarChartTest;
