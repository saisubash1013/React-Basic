import reactImg from "../assets/react-core-concepts.png"
import './Header.css';

const restDescriptions = ["Fundamentals", "crucial", "Core"]

function genRandomInt(max){
  return Math.floor(Math.random() * (max));
}

export default function Header(){

  let description = restDescriptions[genRandomInt(restDescriptions.length)];
  return (
    <header>
        <img src={reactImg} alt="Stylized atom" />
        <h1>React Essentials</h1>
        <p>
          {description} React concepts you will need for almost any app you are
          going to build!
        </p>
      </header>
  );
}
