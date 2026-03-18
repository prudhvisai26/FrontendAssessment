import React from "react";
import "../styles/SearchBar.css";

function SearchBar({search,setSearch}){
    return (
        <div className="search-bar">
            <input
            type="text"
            placeholder="Search by name or email"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            style={{marginBottom:"10pxw"}}
        />
        </div>
    )
}

export default SearchBar;