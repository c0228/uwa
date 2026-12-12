import React from "react";
import { Accordian } from "e-ui-react";

const Parameters = () =>{
 const AmountMultipleOfParameter = () =>{
    return (<>
		<div>Each state may have a rule specifying the minimum denomination step in which stamp paper amounts can be purchased.</div>
		<div><b>For Example</b>, <i>Uttar Pradesh</i> has amountMultipleOf Rs. 10/- it means </div>
		<div className="table-responsive">
			<table className="table">
			    <thead><tr><td><b>Stamp Amount</b></td><td><b>Valid?</b></td></tr></thead>
				<tbody>
					<tr><td><b>Rs. 10/-</b></td><td><span className="badge bg-success"><b>Valid</b></span></td></tr>
					<tr><td><b>Rs. 50/-</b></td><td><span className="badge bg-success"><b>Valid</b></span></td></tr>
					<tr><td><b>Rs. 100/-</b></td><td><span className="badge bg-success"><b>Valid</b></span></td></tr>
					<tr><td><b>Rs. 110/-</b></td><td><span className="badge bg-success"><b>Valid</b></span></td></tr>
					<tr><td><b>Rs. 101/-</b></td><td><span className="badge bg-success"><b>Invalid</b></span></td></tr>
					<tr><td><b>Rs. 105/-</b></td><td><span className="badge bg-success"><b>Invalid</b></span></td></tr>
				</tbody>
			</table>
		</div>
    </>);
 };
 return (<>
  <Accordian id="AccordianExample" 
    data={[{ id:"Item#1", title: (<code><b>amountMultipleOf</b></code>), component:<AmountMultipleOfParameter /> }]} 
  />
 </>);
};

export default Parameters;