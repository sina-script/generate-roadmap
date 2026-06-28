import { useState } from "react";
import fieldsList from "../data/fields";
import TechCard from "./components/TechCard/TechCard";
import "./App.css";

function App() {
  const [selectedField, setSelectedField] = useState("empty");

  const findMainField = () => {
    const mainField = fieldsList.find((field) => {
      return field.name == selectedField;
    });

    return mainField;
  };

  return (
    <div>
      <main>
        <section className="hero-section">
          <h1>Airon Roadmap</h1>

          <div className="select-wrapper">
            <select
              className="modern-select"
              value={selectedField}
              onChange={(event) => {
                setSelectedField(event.target.value);
              }}
            >
              <option value="empty">Choose your path</option>
              {fieldsList.map((field) => {
                return <option value={field.name}>{field.name}</option>;
              })}
            </select>
          </div>

          <div className="technologies">
            {findMainField() &&
              findMainField().technologies.map((tech) => {
                return <TechCard {...tech} />;
              })}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
