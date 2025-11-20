import { useState, useCallback } from 'react';
import './search-bar.css';

interface Props {
  defaultValue: string;
  onSubmit: (v: string) => void;
}

export default function SearchBar({ defaultValue, onSubmit }: Props) {
  const [value, setValue] = useState(defaultValue);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value),
    [],
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      onSubmit(value);
    },
    [onSubmit, value],
  );

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        value={value}
        onChange={handleChange}
        placeholder="Search Reddit…"
      />
      <button type="submit">Search</button>
    </form>
  );
}
