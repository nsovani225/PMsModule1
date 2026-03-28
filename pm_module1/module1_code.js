//import react library
//table of action items 
//1. Finish Module 1, Finish Module 2, Finish Module 3, Finish Module 5  

//Tables are objects 

const ToDo = [
  {
    id: 1,
    name: "Funds",
    category: "Money",
    quantity: 0,
    status: "Not Available"
  },
  {
    id: 2,
    name: "Friends",
    category: "Social",
    quantity: 1,
    status: "Available"
  },
  {
    id: 3,
    name: "VPPs",
    category: "Social",
    quantity: 3,
    status: "Available"
  },
  {
    id: 4,
    name: "Projects",
    category: "Proyectos",
    quantity: 15,
    status: "Available"
  }
];

function ToDoCard({ item }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "12px",
        width: "200px"
      }}
    >
      <h3>{item.name}</h3>
      <p>Category: {item.category}</p>
      <p>Quantity: {item.quantity}</p>
      <p>
        Status:{" "}
        <span
          style={{
            color: item.status === "Available" ? "green" : "red",
            fontWeight: "bold"
          }}
        >
          {item.status}
        </span>
      </p>
    </div>
  );
}
function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>ToDo Inventory</h1>

      <div
        style={{
          display: "flex",
          gap: "16px",
          flexWrap: "wrap"
        }}
      >
        {ToDo.map(item => (
          <ToDoCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default App;
