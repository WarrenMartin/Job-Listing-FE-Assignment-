import { useEffect, useState } from 'react'

function Filters({ filters, setFilters, applyFilters, clearFilters }) {
  const handleChange = e => setFilters({ ...filters, [e.target.name]: e.target.value })

  return (
    <>
      <div className="row g-3 align-items-center">
        <div className="col">
          <input type="text" className="form-control" placeholder="Search for Job" name="search" value={filters.search} onChange={handleChange} />
        </div>
        <div className="col">
          <select className="form-select" name="department" value={filters.department} onChange={handleChange}>
            <option value="">Department</option>
            <option>Quality Assurance</option>
            <option>Project Management</option>
          </select>
        </div>
        <div className="col">
          <select className="form-select" name="location" value={filters.location} onChange={handleChange}>
            <option value="">Location</option>
            <option>Verna, Goa</option>
          </select>
        </div>
        <div className="col">
          <select className="form-select" name="function" value={filters.function} onChange={handleChange}>
            <option value="">Function</option>
            <option>Testing</option>
            <option>Analysis</option>
          </select>
        </div>
        <div className="col-auto">
          <button className="btn btn-success" onClick={applyFilters}><i className="bi bi-search"></i></button>
        </div>
      </div>

      <div className="d-flex align-items-center mt-3">
        {Object.entries(filters).map(([key, val]) => val && (
          <span key={key} className="badge bg-light text-dark border me-2">
            {val} <span className="ms-1 text-danger" style={{ cursor: 'pointer' }} onClick={() => setFilters(prev => ({ ...prev, [key]: '' }))}>×</span>
          </span>
        ))}
        <button className="btn btn-link text-success ms-auto" onClick={clearFilters}>Clear All</button>
      </div>
    </>
  )
}

export default Filters
