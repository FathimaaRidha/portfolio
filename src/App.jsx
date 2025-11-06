import Card from "./Card";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header>
        <h1>Portfolio</h1>
      </header>

      <div className="cards-container">
        <Card
          title="Coding"
          description="I love building web apps with React."
          image="https://via.placeholder.com/150"
        />
        <Card
          title="Photography"
          description="Capturing moments one photo at a time."
          image="https://via.placeholder.com/150"
        />
        <Card
          title="Music"
          description="Playing guitar and composing songs."
          image="https://via.placeholder.com/150"
        />
        <Card
          title="Travel"
          description="Exploring new places and cultures."
          image="https://via.placeholder.com/150"
        />
      </div>
    </div>
  );
}

export default App;
