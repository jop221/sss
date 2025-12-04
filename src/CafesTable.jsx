import { useEffect, useMemo, useState } from "react";
import FilterCafes from "./FilterCafes.jsx";

const PLACEHOLDER_IMG = "https://via.placeholder.com/150";

export default function CafesTable() {
  const [cafes, setCafes] = useState([]);
  const [selectedSubway, setSelectedSubway] = useState("All");

  useEffect(() => {
    const fetchCafes = async () => {
      const response = await fetch("/cafes");
      const data = await response.json();
      setCafes(data.cafes ?? []);
    };

    fetchCafes();
  }, []);

  const filteredCafes = useMemo(
    () =>
      selectedSubway === "All"
        ? cafes
        : cafes.filter((cafe) => cafe.subwayCode === selectedSubway),
    [cafes, selectedSubway],
  );

  return (
    <div className="cafesTable">
      <FilterCafes value={selectedSubway} onChange={setSelectedSubway} />
      <ul className="cardsList">
        {filteredCafes.map((cafe) => (
          <li className="card" key={cafe.id}>
            <img src={cafe.img || PLACEHOLDER_IMG} alt={cafe.name} />
            <h2>{cafe.name}</h2>
            <p>{cafe.desc}</p>
            <p>{cafe.address}</p>
            <p>Subway: {cafe.subwayCode}</p>
            <p>{cafe.workTime}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}