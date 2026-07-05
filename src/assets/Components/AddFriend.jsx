import { useState } from "react";
import Modal from "./Modal";

const AddFriend = ({dummyFriends, setDummyFriends}) => {
   
  const [modalOpen, setModalOpen] = useState(); 

  return (
    <div style={{marginTop:"20px"}}>
      <button className="addFrindBtn" onClick={() => setModalOpen(true)}>
        Add Friend
      </button>

      {modalOpen && (
        <Modal
          setModalOpen={setModalOpen}
          dummyFriends={dummyFriends}
          setDummyFriends={setDummyFriends}
        />
      )}
    </div>
  );
};

export default AddFriend;