import moment from "moment";
import { LuArrowRight } from "react-icons/lu";
import TransactionInfoCard from "../cards/TransactionInfoCard";

const RecentTransactions = ({ transactions = [], onSeeMore }) => {
  const hasData = transactions.length > 0;

  const fallbackTransactions = [
    {
      _id: "1",
      type: "income",
      source: "Freelance",
      amount: 1200,
      date: new Date(),
    },
    {
      _id: "2",
      type: "expense",
      category: "Groceries",
      amount: 300,
      date: new Date(),
    },
    {
      _id: "3",
      type: "income",
      source: "Salary",
      amount: 5000,
      date: new Date(),
    },
    {
      _id: "4",
      type: "expense",
      category: "Transport",
      amount: 150,
      date: new Date(),
    },
    {
      _id: "5",
      type: "expense",
      category: "Entertainment",
      amount: 200,
      date: new Date(),
    },
  ];

  const displayTransactions = hasData ? transactions : fallbackTransactions;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Recent Transactions</h5>

        <button className="card-btn" onClick={onSeeMore}>
          See All <LuArrowRight className="text-base" />
        </button>
      </div>

      <div className="mt-6">
        {displayTransactions.slice(0, 5).map((item) => (
          <TransactionInfoCard
            key={item._id}
            title={item.type === "expense" ? item.category : item.source}
            icon={item.icon}
            date={moment(item.date).format("DD MMM YYYY")}
            amount={item.amount}
            type={item.type}
            hideDeleteBtn
          />
        ))}
      </div>
    </div>
  );
};

export default RecentTransactions;
