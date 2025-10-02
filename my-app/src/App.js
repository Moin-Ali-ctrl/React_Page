import "./App.css";
import { Button, Table } from "react-bootstrap";
import { useState } from "react";

import Counter from "./Counter.js";
function App() {
  const sayHello = () => {
    alert("Welcome To React Page");
  };

  const [count, setCount] = useState(0);
  const [name, setName] = useState(0);

  const handleClick = () => {
    sayHello();
    setCount(count + 1);
  };

  const resetCounter = () => {
    setCount(0);
  };

  const users = [
    { name: "Moin khan", email: "moinali25@gmail.com", contact: 12566 },
    { name: "Rehan khan", email: "rihanali25@gmail.com", contact: 558 },
    { name: "sohan khan", email: "sihanali25@gmail.com", contact: 6395566 },
  ];
  return (
    <div className="App">
      <h1>Hello This Is React Page</h1>
      <br></br>
      <Counter count={count} />
      <h1>count : {count}</h1>
      <Button onClick={handleClick}>Click Me</Button>
      <Button onClick={() => setCount(resetCounter)}>Reset count</Button> <br />
      <br />
      <h2>
        {" "}
        Enetr Name :{" "}
        <input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ maxWidth: "300px", margin: "auto" }}
        />
      </h2>
      {name && <h3 style={{ marginTop: "20px" }}>Hello, {name}! 👋</h3>}
      {count > 5 && (
        <h3 style={{ color: "red", marginTop: "20px" }}>
          Wow! Count is greater than 5 🚀
        </h3>
      )}
      <h1>List With Bootstrap Table</h1>
      <Table variant="dark">
        <tbody>
          <tr>
            <td>S.no</td>
            <td>Name</td>
            <td>Email</td>
            <td>Contact</td>
          </tr>
          {users.map((items, i) => (
            <tr key={i}>
              <td >{i + 1}</td>
              <td>{items.name}</td>
              <td>{items.email}</td>
              <td>{items.contact}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default App;
