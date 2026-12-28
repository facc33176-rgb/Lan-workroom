export default function SearchBar({ value, onChange }) {
  return (
    <label>
      Search{' '}
      <input
        aria-label="search"
        value={value}
        placeholder="name or SKU"
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}
