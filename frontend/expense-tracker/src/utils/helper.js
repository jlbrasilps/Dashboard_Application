import moment from "moment";

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Obtém as iniciais do nome (primeiras letras de cada palavra)
export const getInitials = (name) => {
  if (!name) return "";

  const words = name.split(" "); // Corrigido para separar por espaço
  let initials = "";

  for (let i = 0; i < Math.min(words.length, 2); i++) {
    // Corrigido 'lenght' para 'length'
    initials += words[i][0]; // Corrigido a sintaxe para pegar a primeira letra
  }

  return initials.toUpperCase();
};

// Adiciona separador de milhar a um número
export const addThousandsSeparator = (num) => {
  if (num == null || isNaN(num)) return "";

  const [integerPart, fractionalPart] = num.toString().split(".");
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return fractionalPart
    ? `${formattedInteger}.${fractionalPart}`
    : formattedInteger;
};

// Prepara os dados do gráfico de barras de despesas
export const prepareExpenseBarChartData = (data = []) => {
  const chartData = data.map((item) => ({
    category: item?.category,
    amount: item?.amount,
  }));

  return chartData;
};

export const prepareIncomeBarChartData = (data = []) => {
  const sortedData = [...data].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const chartData = sortedData.map((item) => ({
    month: moment(item?.date).format("DD MMM"),
    amount: item?.amount,
    source: item?.source,
  }));

  return chartData;
};
