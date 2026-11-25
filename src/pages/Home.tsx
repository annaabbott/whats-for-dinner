import React from 'react';
import { Link } from 'react-router';

export default function Home() {
  const [search, setSearch] = React.useState('');

  function handleSearchChange(event: React.ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  function handleSearchSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    // Handle search submission logic here
    alert(`Searching for: ${search}`);
  }

  return (
    <section className="card">
      <p className="eyebrow">What's for Dinner?</p>
      <form onSubmit={handleSearchSubmit}>
        <input
          type="text"
          id="search"
          value={search}
          onChange={handleSearchChange}
          placeholder="Search for recipes..."
        />
        <button type="submit">Search</button>
      </form>
      <Link className="button" to="/about">
        Search Recipes
      </Link>
      <Link className="button" to="/hello">
        Search Categories
      </Link>
    </section>
  );
}
