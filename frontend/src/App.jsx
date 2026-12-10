
import { useState, useEffect } from 'react'
import './App.css'

const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

function App() {
  const [jobs, setJobs] = useState([])
  const [cities, setCities] = useState([])
  const [query, setQuery] = useState('')
  const [city, setCity] = useState('')
  const [fresherOnly, setFresherOnly] = useState(true)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`${API}/cities`)
      .then(res => {
        if (!res.ok) throw new Error('Could not load cities')
        return res.json()
      })
      .then(setCities)
      .catch(() => setCities([]))
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    const timer = setTimeout(async () => {
      setLoading(true)
      setError('')

      try {
        const params = new URLSearchParams({
          city,
          q: query,
          fresher_only: String(fresherOnly)
        })

        const res = await fetch(
          `${API}/jobs?${params}`,
          { signal: controller.signal }
        )

        if (!res.ok) {
          throw new Error('Unable to fetch jobs')
        }

        const data = await res.json()
        setJobs(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Unable to connect to the job server.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }, 250)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query, city, fresherOnly])

  function resetFilters() {
    setQuery('')
    setCity('')
    setFresherOnly(true)
  }

  return (
    <>
      <header className="navbar">
        <div className="nav-inner">
          <div className="logo">Job<span>Feed.</span></div>
          <span className="nav-label">Career discovery</span>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <span className="eyebrow">YOUR CAREER STARTS HERE</span>
          <h1>Find your next <span>opportunity.</span></h1>
          <p>
            Discover jobs for freshers and early-career
            professionals.
          </p>
        </section>

        <section className="filters">
          <div className="filter-grid">
            <label>
              Job role
              <input
                type="search"
                placeholder="Developer, Analyst..."
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </label>

            <label>
              Location
              <select
                value={city}
                onChange={e => setCity(e.target.value)}
              >
                <option value="">All cities</option>
                {cities.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="filter-bottom">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={fresherOnly}
                onChange={e => setFresherOnly(e.target.checked)}
              />
              Fresher opportunities only
            </label>

            <button onClick={resetFilters} className="reset">
              Reset filters
            </button>
          </div>
        </section>

        <div className="results-header">
          <h2>Available opportunities</h2>
          <span>
            {loading ? 'Searching...' : error ? 'Unavailable' : `${jobs.length} jobs found`}
          </span>
        </div>

        {loading ? (
          <div className="status">Loading opportunities...</div>
        ) : error ? (
          <div className="status error">{error}</div>
        ) : jobs.length === 0 ? (
          <div className="status">
            <h3>No matching jobs found</h3>
            <p>Try changing your search or location.</p>
            <button onClick={resetFilters}>Clear filters</button>
          </div>
        ) : (
          <section className="jobs-grid">
            {jobs.map((job, index) => (
              <article
                className="job-card"
                key={`${job.url}-${index}`}
              >
                <div className="company-icon">
                  {job.company.charAt(0).toUpperCase()}
                </div>

                <h3>{job.title}</h3>
                <p className="company">{job.company}</p>

                <div className="tags">
                  <span>{job.city}</span>
                  <span>{job.experience}</span>
                </div>

                <div className="card-bottom">
                  <small>{job.posted_on}</small>
                  {/^https?:\/\//i.test(job.url || '') && (
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View listing ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </section>
        )}
      </main>

      <footer>
        JobFeed · Engineering assignment · Demo job data
      </footer>
    </>
  )
}

export default App
