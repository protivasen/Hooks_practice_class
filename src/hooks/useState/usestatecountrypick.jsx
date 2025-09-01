import React, { useState } from "react";

export default function UseStateCountryCapital() {
  const [capital, setCapital] = useState("");

  const countries = [
    { name: "India", capital: "New Delhi" },
    { name: "USA", capital: "Washington, D.C." },
    { name: "France", capital: "Paris" },
    { name: "Japan", capital: "Tokyo" },
    { name: "Australia", capital: "Canberra" },
  ];

  const onChangeFun = (e) => {
    setCapital(e.target.value);
  };

  return (
    <>
      <select value={capital} onChange={onChangeFun}>
        <option value="">-- Select a Country --</option>
        {countries.map((country, index) => (
          <option key={index} value={country.capital}>
            {country.name}
          </option>
        ))}
      </select>

      {capital && (
        <div
          style={{
            marginTop: "20px",
            padding: "10px",
            width: "200px",
            textAlign: "center",
            borderRadius: "8px",
            // border: "1px solid #ccc",
            // background: "#a96f6fff",
          }}
        >
         {capital}
        </div>
      )}
    </>
  );
}