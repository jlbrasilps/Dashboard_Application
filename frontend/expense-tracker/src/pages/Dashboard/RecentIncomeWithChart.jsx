import { useEffect, useState } from "react";
import CustomPieChart from "../../components/Charts/CustomPieChart";

const COLORS = ["#875CF5", "#FA2C37", "#FA2C37", "#FF6900", "#4f39f6"];

const RecentIncomeWithChart = ({ data, totalIncome }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    console.log("📈 Dados recebidos em RecentIncomeWithChart:", data);

    if (Array.isArray(data) && data.length > 0) {
      const dataArr = data.map((item) => ({
        name: item?.source || item?.name || "N/A",
        amount: item?.amount || item?.value || item?.total || 0,
      }));
      setChartData(dataArr);
    } else {
      console.warn("⚠️ Nenhum dado válido recebido para o gráfico de renda.");
      setChartData([]);
    }

    return () => {};
  }, [data]);

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Last 60 Days Income</h5>
      </div>

      {chartData.length > 0 ? (
        <CustomPieChart
          data={chartData}
          label="Total Income"
          totalAmount={`$${totalIncome}`}
          showTextAnchor
          colors={COLORS}
        />
      ) : (
        <p className="text-sm text-gray-500 mt-4">No income data available.</p>
      )}
    </div>
  );
};

export default RecentIncomeWithChart;
