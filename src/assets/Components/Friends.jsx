const Friends = ({ friends, setSelectFriend, selectFriend }) => {
  return (
    <div>
      
  
    <div className="bodySet">
      <div className="imgSet">
        <img
          width="100%"
          height="100%"
           src={friends.img}
           alt={friends.name}
        />
      </div>
       
      <div>
        
        <p>{friends.name}</p>
        <p>{
           friends.balance < 0 ? `You will receive ${friends.name} from ${Math.abs(friends.balance)} ruppes` :
           `You will pay ${friends.name}  to ${Math.abs(friends.balance)} ruppes` 
          }</p>
      </div>

       {
  friends.name === selectFriend?.name ? (
    <button onClick={() => setSelectFriend()}>Close</button>
  ) : (
    <button  onClick={() => setSelectFriend(friends)}>
      Select
    </button>
  )
}
    </div>  
      
    </div>
    
  );
};

export default Friends;
