import type { portfoType } from "./HomePage";

type detailType = {
  portfoData: portfoType;
};

const SelectedData = ({ portfoData }: detailType) => {
  const fields = [
    { label: "Reference", value: portfoData.referencePortfolio },
    { label: "ShortName", value: portfoData.shortName },
    {
      label: "ActiveStatus",
      value: portfoData.activeStatus ? "True" : "False",
    },
    { label: "Risk Level", value: portfoData.riskLevel },
    { label: "Draft Flag", value: portfoData.draftFlag ? "True" : "False" },
  ];

  return (
    <div className="min-h-dvh flex items-center justify-center ">
      <div className="max-w-7xl">
        <h1 className="text-center font-bold  text-2xl mb-4">Detail</h1>
        <table className="border min-w-full">
          <thead className="bg-gray-300">
            <tr>
              <th scope="col" className="px-6 py-3 border-b">
                Name
              </th>
              <th scope="col" className="px-6 py-3 border-b">
                Value
              </th>
            </tr>
          </thead>
          <tbody>
            {fields.map((f) => {
              return (
                <tr key={f.label}>
                  <td className="px-6 py-3 font-medium">{f.label}</td>
                  <td className="px-6 py-3 font-medium">{f.value}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SelectedData;
