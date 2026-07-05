import { useState } from "react";




const Modal = ({friends, dummyFriends, setDummyFriends, setModalOpen}) => {
  const [friendName, setFriendName] = useState("");
  const [friendImg, setFriendImg] = useState("");
  

  const addHandler = () => {
    let newFrndlist = [...dummyFriends]
    
    newFrndlist.push({
      name:friendName,
      img: friendImg,
      balance: 0,
    })
    setDummyFriends(newFrndlist)
  };

  return (
    <div className="modal" >
      <div style={{display:"flex", flexDirection:"column", gap:"9px"}}>
        <p>Friend Name</p>
        <input
          type="text"
          placeholder=""
          onChange={(e) => setFriendName(e.target.value)}
      style={{borderRadius:"4px", width:" 45.5%"}}  />
      </div>

      <div style={{display:"flex", flexDirection:"column", gap:"5px"}}>
        <p>Friend img</p>
        <input style={{borderRadius:"4px",width:" 45.5%"}}
          type="text"
          placeholder=""
          onChange={(e) => setFriendImg(e.target.value)}
        />
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "10px",
        }}
      >
        <button className="addFrindBtn" onClick={addHandler}>Add</button>
        <button className="addFrindBtn" onClick={()=>setModalOpen(false)} >Close</button>
      </div>
    </div>
  );
};

export default Modal;
