import type { ChangeEvent } from "react";
import type { portfoType } from "./HomePage"

type dropDownType = {
    portfolios : portfoType[]
    selectedPort : string;
    handleSelectPort : (e:ChangeEvent<HTMLSelectElement>) => void
}

const DropDown = ({portfolios,selectedPort,handleSelectPort}:dropDownType) => {

const renderPorto = portfolios.map((portfo)=>{
    return (
        <option key={portfo.uniqueId} value={portfo.referencePortfolio}>
            {portfo.referencePortfolio}
        </option>
    )
})

  return (
<>
    <label htmlFor="optionPort">Portfolio Selection: </label>
    <select name="option" 
    id="optionPort"
    value={selectedPort}
    onChange={handleSelectPort}
    className=" gap-2 border border-gray-300 rounded-md p-2 m-2"
    >
<option value="">Select Portfolio</option>
    {renderPorto}
    </select>
</>
  )
}

export default DropDown