import { useState } from "react";
const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];
function Buttons({ children, onclick }) {
  return (
    <button className="button" onClick={onclick}>
      {children}
    </button>
  );
}
export default function App() {
  const [Friends, setfriends] = useState(initialFriends);
  const [ShowAddFriends, SetShowAddFriends] = useState(false);
  const [selectedfriend, setselectedfriend] = useState(null);
  function handleshowaddfriend() {
    SetShowAddFriends((show) => !show);
  }
  function handleAddFriend(friend) {
    setfriends((Friends) => [...Friends, friend]);
    SetShowAddFriends(false);
  }
  function hanleselectedfriend(friend) {
    setselectedfriend((cur) => (cur?.id === friend?.id ? null : friend));
    SetShowAddFriends(false);
  }
  function handleSplitBill(value) {
    console.log(value);
    setfriends((Friends) =>
      Friends.map((friend) =>
        friend.id === selectedfriend.id
          ? { ...friend, balance: friend.balance + value }
          : friend
      )
    );
    setselectedfriend(null);
  }
  return (
    <div className="app">
      <div className="sidebar">
        <FriendsList
          Friend={Friends}
          onselection={hanleselectedfriend}
          selectedfriend={selectedfriend}
        />
        {ShowAddFriends && <Formaddfriends onaddfreind={handleAddFriend} />}
        <Buttons onclick={handleshowaddfriend}>
          {ShowAddFriends ? "Close" : "Add Friends"}
        </Buttons>
      </div>
      {selectedfriend && (
        <FormSplitBill
          selectedfriend={selectedfriend}
          onSplitBill={handleSplitBill}
          key={selectedfriend.id}
        />
      )}
    </div>
  );
}
function FriendsList({ Friend, onselection, selectedfriend }) {
  return (
    <ul>
      {Friend.map((element) => (
        <Friends
          friend={element}
          key={element.id}
          onselection={onselection}
          selectedfriend={selectedfriend}
        />
      ))}
    </ul>
  );
}
function Friends({ friend, onselection, selectedfriend }) {
  const isselected = selectedfriend?.id === friend?.id;
  return (
    <li className={isselected ? "selected" : ""}>
      <img src={friend.image} alt={friend.name} />
      <h3>{friend.name}</h3>
      {friend.balance < 0 && (
        <p className="red">
          {friend.name} ownes You {Math.abs(friend.balance)}
        </p>
      )}
      {friend.balance > 0 && (
        <p className="green">
          Your own {friend.name} {Math.abs(friend.balance)}
        </p>
      )}
      {friend.balance === 0 && <p>Your and {friend.name} are even</p>}
      <Buttons onclick={() => onselection(friend)}>
        {isselected ? "Close" : "Select"}
      </Buttons>
    </li>
  );
}

function Formaddfriends({ onaddfreind }) {
  const [name, setname] = useState("");
  const [image, setimage] = useState("https://i.pravatar.cc/48");

  function handlesubmit(e) {
    e.preventDefault();
    if (!name || !image) return;
    const id = crypto.randomUUID();
    const newfriend = { name, image: `${image}?=${id}`, balance: 0, id };
    onaddfreind(newfriend);
    setname("");
    setimage("https://i.pravatar.cc/48");
  }
  return (
    <form className="form-add-friend" onSubmit={handlesubmit}>
      <label> Friend Name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setname(e.target.value)}
      />
      <label>image URL</label>
      <input
        type="text"
        value={image}
        onChange={(e) => setimage(e.target.value)}
      />
      <Buttons>Add </Buttons>
    </form>
  );
}
function FormSplitBill({ selectedfriend, onSplitBill }) {
  const [bill, setbill] = useState("");
  const [payByUser, setpayByUser] = useState("");
  const paybyfriend = bill ? bill - payByUser : "";
  const [WhoIsPaying, setWhoIsPaying] = useState("user");
  function handleSubmit(e) {
    e.preventDefault();
    if (!bill || !payByUser) return;
    onSplitBill(WhoIsPaying === "user" ? paybyfriend : -payByUser);
  }
  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>Split abill with {selectedfriend.name}</h2>
      <label>Bill Value</label>
      <input
        type="text"
        value={bill}
        onChange={(e) => setbill(Number(e.target.value))}
      />
      <label>Your Experence</label>
      <input
        type="text"
        value={payByUser}
        onChange={(e) =>
          setpayByUser(
            Number(e.target.value) > bill ? payByUser : Number(e.target.value)
          )
        }
      />
      <label> {selectedfriend.name} s Experence</label>
      <input type="text" disabled value={paybyfriend} />
      <label>Who is paying the bill</label>
      <select
        value={WhoIsPaying}
        onChange={(e) => setWhoIsPaying(e.target.value)}
      >
        <option value="user">YOU</option>
        <option value="friend"> {selectedfriend.name}</option>
      </select>
      <Buttons>Split bill</Buttons>
    </form>
  );
}
