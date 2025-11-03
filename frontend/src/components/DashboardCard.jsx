const DashboardCard = ({ title, value }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 flex flex-col justify-center items-center w-60">
      <h3 className="text-gray-600 text-lg font-medium">{title}</h3>
      <p className="text-3xl font-bold text-indigo-700 mt-2">{value}</p>
    </div>
  );
};

export default DashboardCard;
