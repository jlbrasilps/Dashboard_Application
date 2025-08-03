import {
  LuUtensils,
  LuTrendingUp,
  LuTrendingDown,
  LuTrash2,
} from "react-icons/lu";

const TransactionInfoCard = ({
  title,
  date,
  amount,
  type,
  hideDeleteBtn,
  onDelete, // <- adicionada
}) => {
  return (
    <div className="group relative flex items-center gap-4 mt-2 p-3 rounded-lg hover:bg-gray-100/60">
      <div className="w-12 h-12 flex items-center justify-center text-xl text-gray-800 bg-gray-100 rounded-full">
        (
        <LuUtensils />)
      </div>

      <div>
        <div>
          <p>{title}</p>
          <p>{date}</p>
        </div>

        <h1> FUNCIONA PORRA</h1>
        <div className="flex items-center gap-2">
          {!hideDeleteBtn && (
            <button onClick={onDelete}>
              <LuTrash2 size={18} />
            </button>
          )}

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-md">
            <h6>
              {type === "income" ? "+" : "-"} ${amount}
            </h6>
            {type === "income" ? <LuTrendingUp /> : <LuTrendingDown />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionInfoCard;
