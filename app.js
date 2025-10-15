function CounterApp() {
  const [count, setCount] = React.useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div>
      <h1>React Counter App</h1>
      <div className="counter-box">
        <button onClick={decrement} className="btn">−</button>
        <span className="count">{count}</span>
        <button onClick={increment} className="btn">+</button>
      </div>
    </div>
  );
}

// Render the component
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<CounterApp />);
