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
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRutM9EAlN3_ndedZ0uVy2dILU1P6Jc4wW1bg&s"
        />
        <Card
          title="Photography"
          description="Capturing moments one photo at a time."
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW_B5r0bFK41Y2wI266qBGM9Y0o5E8fTv-Cg&s"
        />
        <Card
          title="Music"
          description="Playing guitar and composing songs."
          image="https://media.istockphoto.com/id/1064852106/photo/this-is-my-kinda-music.jpg?s=612x612&w=0&k=20&c=1pgsUGkDrMqYMOPPFVYNLgQ3DEfyugLNOFOTk2APPhk="
        />
        <Card
          title="Travel"
          description="Exploring new places and cultures."
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXQVrYXj77SO2W8QITTfDXNsZAkuS0QzC5mw&s"
        />
      </div>
    </div>
  );
}

export default App;
