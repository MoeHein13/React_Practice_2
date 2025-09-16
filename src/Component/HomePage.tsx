import axios from "axios";
import { useEffect, useState, type ChangeEvent } from "react";
import DropDown from "./DropDown";
import SelectedData from "./SelectedData";
import EmptyState from "./EmptyState";

export type portfoType = {
  referencePortfolio: string;
  shortName: string;
  activeStatus: boolean;
  riskLevel: number;
  draftFlag: boolean;
  uniqueId: string;
};

const HomePage = () => {
  const [portfolios, setPortfolio] = useState<portfoType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedPort, setSelectedPort] = useState("");
  const [portfoData, setPortfoData] = useState<portfoType | null>(null);

  const fetchData = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8000/referencePortfolio"
      );
      setPortfolio(response.data);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Error Fetching Data");
    } finally {
      setLoading(false);  
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const hanldeSelectPort = (e:ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedPort(value)

    if(value){
        const select = portfolios.find(p=> p.referencePortfolio === value)
        setPortfoData(select ?? null)
    }
    else{
        setPortfoData(null)
    }
     
  };

  return (
    <>
      {loading && <div className="text-blue-300 text-center"> Loading....</div>}
      {error && <div className="text-red-500 text-center">{error}</div>}
      {!loading && !error && (
        <div className="m-3 ">
          <DropDown portfolios={portfolios} selectedPort={selectedPort} handleSelectPort={hanldeSelectPort} />
          {portfoData ? <SelectedData portfoData={portfoData}/> : <EmptyState/>}
        </div>
       
      )}
    </>
  );
};

export default HomePage;
