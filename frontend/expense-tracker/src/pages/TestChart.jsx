import React from "react";
import CustomBarChart from "../components/Charts/CustomBarChart";

const TestChart = () => {
  const mockData = [
    { category: "Salário", amount: 3000 },
    { category: "Freela", amount: 1500 },
    { category: "Bônus", amount: 800 },
  ];

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-6">Gráfico de Teste</h2>
      <CustomBarChart data={mockData} />
    </div>
  );
};

export default TestChart;
