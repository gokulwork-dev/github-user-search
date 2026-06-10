import {useState} from 'react';

function SearchBar({username, setUsername, handleSearch}) {
   

    return (
        <form className="search-bar" onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
        }}>
            <input type="text" placeholder="Enter username" value={username} onChange={(e) => setUsername(e.target.value)} />
            <button type="submit">Search</button>
        </form>
    )
}

export default SearchBar;