const SUBWAY_OPTIONS = [
  { name: "Арбатская", code: "Arbat" },
  { name: "Александровский сад", code: "Alexanders Garden" },
  { name: "Московская", code: "Moscow" },
  { name: "Парк Культуры", code: "Culture" },
  { name: "Театральная", code: "Theater" },
];

export default function FilterCafes({ value, onChange }) {
  return (
    <div className="controls">
      <select
        id="subway"
        name="subway"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="All">Все</option>
        {SUBWAY_OPTIONS.map(({ code, name }) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
}