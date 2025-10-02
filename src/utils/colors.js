export const getStatusColor = (status) => {
  if (status === "Alive") return "bg-green-700";
  if (status === "Dead") return "bg-red-700";
  return "bg-gray-600";
};
