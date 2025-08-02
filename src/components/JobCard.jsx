function JobCard({ job }) {
  return (
    <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
      <div className="text-start">
        <h6 className="mb-1 fw-semibold">{job.title}</h6>
        <div className="text-muted small">{job.location}</div>
      </div>
      <div>
        <a href={`/jobs/${job.id}`} className="btn btn-outline-primary btn-sm">
          View job
        </a>
      </div>
    </div>
  )
}

export default JobCard
