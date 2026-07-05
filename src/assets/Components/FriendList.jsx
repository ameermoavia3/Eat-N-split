


import Friends from "./Friends";

const FriendList = ({dummyFriends, setDummyFriends, selectFriend,  setSelectFriend={setSelectFriend}}) => {
  return (
    <div className="container">
    <div className="friendList">
      <h2>My Friends</h2>
      {
       dummyFriends.map((friends)=> <Friends  friends={friends} selectFriend={selectFriend}  setSelectFriend={setSelectFriend}/> ) 

      }
    </div>
    </div>
  );
};

export default FriendList;