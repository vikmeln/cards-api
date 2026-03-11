import { useEffect, useState } from "react";
import "./App.css";

type Text = {
  title: string;
  body: string;
};

function App() {
  const [texts, setTexts] = useState<Text[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts/");
      const data: Text[] = await res.json();
      setTexts(data);
    };
    fetchData();
  }, []);

  return (
    <div className="container">
      {texts.map((text) => (
        <div className="card" key={text.title}>
          <div className="card-header">Название панели</div>

          <div className="card-content">
            <h2 className="title">{text.title}</h2>
            <p>{text.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
