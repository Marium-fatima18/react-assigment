import { useState } from "react";
import Form from "./Form";
import Table from "./Table";
import "./App.css";

function App() {
  const [data, setData] = useState([]);

  const handleSubmit = (newData) => {
    setData([...data, newData]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>form</h1>

      
      <Form onSubmit={handleSubmit} />

      <br /><br />
      <Table data={data} />
    </div>
  );
}

export default App;