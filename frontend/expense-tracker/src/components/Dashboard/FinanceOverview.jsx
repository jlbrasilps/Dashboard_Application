import CustomPieChart from "../Charts/CustomPieChart";

const COLORS = ["#00C49F", "#FF8042", "#8884d8"]; // Income, Expense, Balance

const FinanceOverview = ({ totalBalance, totalIncome, totalExpense }) => {
  const balanceData = [
    { name: "Income", amount: Number(totalIncome) || 1 },
    { name: "Expense", amount: Number(totalExpense) || 5 },
    { name: "Balance", amount: Number(totalBalance) || 8 },
  ];

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h5 className="text-lg font-semibold">Financial Overview</h5>
      </div>

      <CustomPieChart
        data={balanceData}
        label="Summary"
        totalAmount={`$${totalBalance || 0}`}
        colors={COLORS}
        showTextAnchor
      />
    </div>
  );
};

export default FinanceOverview;
