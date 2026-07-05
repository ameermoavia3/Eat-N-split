import { useState } from "react";


const SplitBill = ({selectFriend, dummyFriends,setDummyFriends}) => {
    
    const [billValue, setBillValue] = useState(0);
    const [yourExpence, setYourExpence] = useState(0);
    const [paidBill, setPaidBill] = useState("You");


    const splitBillMan = () => {
    let newBill = dummyFriends.map((frnd)=>{
      if ( frnd.name === selectFriend.name) {
        return {
          ...frnd,
          balance: paidBill === "You" ? frnd.balance - (billValue - yourExpence) : frnd.balance + yourExpence

        }
      }
      return frnd
    })
  setDummyFriends(newBill)
}
 
    
  
  return (
    <div className="friendList, splitBill" >
      <h1 style={{marginBottom:"10px"}}>Split Bill with {selectFriend.name}</h1>

      <p>Bill Value</p>
      <input type="text" onChange={(e) => setBillValue(Number(e.target.value))}/>

      <p>Your Expense</p>
      <input type="text" onChange={(e) => setYourExpence(Number(e.target.value))}/>

      <p>Friend Expense</p>
      <input type="text" value={billValue - yourExpence}/>

      <p>Who is paying the Bill?</p>

       <div  style={{display:"flex", gap:"10px", textAlign:"center" }}>
      <select className="addFrindBtn" onChange={(e)=>setPaidBill(e.target.value)}>
        
        <option style={{textAlign:"center",border:"none"}} value="You">You</option>
        <option style={{textAlign:"center"}}>{selectFriend.name}</option>
      </select>

      <button className="addFrindBtn" onClick={splitBillMan}>Split Bill</button>
      </div>
    </div>
  );
};

export default SplitBill;