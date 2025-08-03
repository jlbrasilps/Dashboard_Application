import React, { useEffect, useState } from "react";
import { LuPlus } from "react-icons/lu";
import CustomBarChart from "../Charts/CustomBarChart";

const IncomeOverview = ({ transactions, onAddIncome }) => {
  const [chartData, setChartData] = useState([]); // Corrigido nome do state

  useEffect(() => {
    console.log("transactions recebidas:", transactions);

    // Teste com dados fictícios para verificar o gráfico
    setChartData([
      { category: "01 Jun", amount: 400 },
      { category: "02 Jun", amount: 800 },
      { category: "03 Jun", amount: 300 },
    ]);

    // Descomente abaixo se quiser voltar a usar os dados reais depois
    // const result = prepareIncomeBarChartData(transactions);
    // setChartData(result);
  }, [transactions]);

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <h5 className="text-lg">Income Overview</h5>
          <p className="text-xs text-gray-400 mt-0.5">
            Track your earnings over time and analyze your income trends
          </p>
        </div>

        <button className="flex items-center gap-1" onClick={onAddIncome}>
          <LuPlus className="text-lg" />
          Add Income
        </button>
      </div>

      <div className="mt-10">
        <CustomBarChart data={chartData} />
      </div>
    </div>
  );
};

export default IncomeOverview;
