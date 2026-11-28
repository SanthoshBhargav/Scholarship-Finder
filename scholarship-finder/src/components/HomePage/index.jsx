
// Updated JSX with minor structural improvements
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [scholarships, setScholarships] = useState([{
    _id: "1",
    shortDescription: "This is a sample scholarship description.",
    deadline: "12-12-2025",
    name: "Name",
    amountType: "Full",
    category: "Monetary",
    description: "nothing",
    minGPA: 7.5,
    location: "INDIA",
    eligibleCourses: ['CSE','ECE','EEE'],
    provider: "NTSE",
    contactEmail: "ntse@gmail.com",
    contactPhone: 123456789,
    website: "http://localhost:5137"
  }]);
  
  const [loading, setLoading] = useState(true);
  const [filteredScholarships, setFilteredScholarships] = useState([...scholarships]);
  const [page, setPage] = useState(1);
  const itemsPerPage = 12;
  const [filter, setFilter] = useState({
    category: '',
    deadline: '',
    search: '',
    eligibilitySearch: ''
  });

  useEffect(() => {
    const jwtoken = localStorage.getItem('jwtoken');
    if (!jwtoken) {
      navigate('/login');
    }
  });

  useEffect(() => {
    const fetchScholarships = async () => {
      try {
        const response = await fetch('http://localhost:3000/scholarships');
        const data = await response.json();
        setScholarships(data);
        setFilteredScholarships(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching scholarships:', error);
        setLoading(false);
      }
    };

    fetchScholarships();
  }, []);

  useEffect(() => {
    const applyFilters = () => {
      let filtered = scholarships;

      if (filter.category) {
        filtered = filtered.filter(scholarship => scholarship.category === filter.category);
      }
      
      if(filter.deadline === 'always-open') {
        filtered = filtered.filter(scholarship => scholarship.Deadline === 'Always Open');
      }else if (filter.deadline=== 'six-months') {
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() + 6);
        filtered = filtered.filter(scholarship => (new Date(scholarship.Deadline) <= sixMonthsAgo && new Date(scholarship.Deadline) >= new Date()));
      }else if (filter.deadline === 'month') {
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(oneMonthAgo.getMonth() + 1);
        filtered = filtered.filter(scholarship => (new Date(scholarship.Deadline) <= oneMonthAgo && new Date(scholarship.Deadline) >= new Date()));
      }else if (filter.deadline === 'week') {
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() + 7);
        filtered = filtered.filter(scholarship => (new Date(scholarship.Deadline) <= oneWeekAgo && new Date(scholarship.Deadline) >= new Date()));
      }

      if(filter.search!==''){
        filtered = filtered.filter(scholarship => {
          return (scholarship.name.toLocaleLowerCase().includes(filter.search.toLocaleLowerCase()) || 
                  scholarship.Description.toLocaleLowerCase().includes(filter.search.toLocaleLowerCase()))
      });
      }

      if(filter.eligibilitySearch!==''){
        filtered = filtered.filter(scholarship => {
          return scholarship.Eligibility.toLocaleLowerCase().includes(filter.eligibilitySearch.toLocaleLowerCase());
        })
      }

      setFilteredScholarships(filtered);
      setPage(1);
    };

    applyFilters();
  }, [filter, scholarships]);

  const totalPages = Math.ceil(filteredScholarships.length / itemsPerPage);
  const paginatedScholarships = filteredScholarships.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const changePage = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScholarshipClick = (id) => {
    navigate(`/scholarship/${id}`);
  };

  const urgentDeadlines = scholarships.filter(scholarship => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() + 7);
    return (new Date(scholarship.deadline) <= oneWeekAgo);
  });

  return (
    <div className="home-page">
      <div className="home-container">
        <header className="home-header">
          <h1 className='heading1'>Find Your Perfect Scholarship</h1>
          <div className="urgent-notifications">
            {urgentDeadlines.length > 0 && (
              <div className="urgent-alert">
                <span>⚠️</span> {urgentDeadlines.length} scholarships with approaching deadlines!
              </div>
            )}
          </div>
        </header>

        <div className="filter-section">
          <h2>Discover Opportunities</h2>
          <div className="filter-grid">
            <div className="filter-group">
              <label htmlFor="category">Scholarship Type</label>
              <select 
                onChange={(e) => setFilter({...filter, category: e.target.value})} 
                id="category" 
                name="category"
              >
                <option value="">All Categories</option>
                <option value="monetary">Monetary</option>
                <option value="tuition_waiver">Tuition Waiver</option>
                <option value="mixed">Mixed</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div className="filter-group">
              <label htmlFor="deadline">Application Deadline</label>
              <select 
                onChange={(e) => setFilter({...filter, deadline: e.target.value})} 
                id="deadline" 
                name="deadline"
              >
                <option value="">All Deadlines</option>
                <option value="week">Within a Week</option>
                <option value="month">Within a Month</option>
                <option value="six-months">Within Six Months</option>
                <option value="always-open">Always Open</option>
              </select>
            </div>
            
            <div className='filter-group'>
              <label>Search Scholarships</label>
              <input 
                placeholder='Search by name or description...' 
                type='text' 
                onChange={(e) => setFilter({...filter, search: e.target.value})} 
              />
            </div>
            
            <div className='filter-group'>
              <label>Eligibility Filter</label>
              <input 
                placeholder='E.g. Undergraduate, PhD, Engineering...' 
                type='text' 
                onChange={(e) => setFilter({...filter, eligibilitySearch: e.target.value})} 
              />
            </div>
          </div>
        </div>

        <div className="scholarships-list">
          {loading ? (
            <div className="loading">🔍 Searching scholarships...</div>
          ) : filteredScholarships.length === 0 ? (
            <div className="no-results">
              ✨ No scholarships match your filters. Try adjusting your search criteria.
            </div>
          ) : (
            paginatedScholarships.map((scholarship, index) => (
              <div 
                key={scholarship._id} 
                className="scholarship-card"
                onClick={() => handleScholarshipClick(scholarship._id)}
              >
                <h3>{scholarship.name}</h3>
                <div className="scholarship-details">
                  <span className="amount-badge">
                    {scholarship.category || 'Scholarship'}
                  </span>
                  <span>Deadline: {
                    new Date(scholarship.Deadline).toLocaleDateString() === "Invalid Date" 
                      ? scholarship.Deadline 
                      : new Date(scholarship.Deadline).toLocaleDateString()
                  }</span>
                </div>
                <p className="description">
                  {scholarship.Description}
                </p>
                <div className="eligibility">
                  <span>Courses: {scholarship.eligibleCourses?.join(', ') || 'All'}</span>
                  <span>GPA: {scholarship.minGPA || 'N/A'}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {totalPages > 1 && (
          <div className="pagination">
            <button onClick={() => changePage(page - 1)} disabled={page === 1}>
              Previous
            </button>
            <span>Page {page} of {totalPages}</span>
            <button onClick={() => changePage(page + 1)} disabled={page === totalPages}>
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;