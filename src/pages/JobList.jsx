import React, { useState } from "react";
import jobs from "../data/jobs";
import { Card, Button, Container, Row, Col, Badge, Form, CloseButton } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const groupByDepartment = (jobs) => {
  return jobs.reduce((acc, job) => {
    (acc[job.department] = acc[job.department] || []).push(job);
    return acc;
  }, {});
};

const getUnique = (field) => [...new Set(jobs.map((job) => job[field]))].filter(Boolean);

export default function JobList() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ department: "", location: "", type: ""});

  const navigate = useNavigate();

  const departments = getUnique("department");
  const locations = getUnique("location");
  const types = getUnique("type");

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = search.trim() === "" || job.title.toLowerCase().includes(search.toLowerCase());

    const matchesDept = !filters.department || job.department === filters.department;
    const matchesLoc = !filters.location || job.location === filters.location;
    const matchesType = !filters.type || job.type === filters.type;

    return matchesSearch && matchesDept && matchesLoc && matchesType;
  });

  const deptJobs = groupByDepartment(filteredJobs);

  const removeFilter = (field) =>
    setFilters((f) => ({ ...f, [field]: "" }));

  const clearAllFilters = () =>
    setFilters({ department: "", location: "", type: "" });

  return (
    <Container className="py-4">
      <Row className="mb-3">
        <Col md>
          <Form.Control placeholder="Search for Job" value={search} onChange={(e) => setSearch(e.target.value)}/>
        </Col>
        <Col md>
          <Form.Select aria-label="Department" value={filters.department} onChange={e => setFilters(f => ({ ...f, department: e.target.value }))}>
            <option value="">Department</option>
            {departments.map((dept) => ( <option key={dept} value={dept}>{dept}</option>))}
          </Form.Select>
        </Col>
        <Col md>
          <Form.Select aria-label="Location" value={filters.location} onChange={e => setFilters(f => ({ ...f, location: e.target.value }))}>
            <option value="">Location</option>
            {locations.map((loc) => ( <option key={loc} value={loc}>{loc}</option>))}
          </Form.Select>
        </Col>
        <Col md>
          <Form.Select aria-label="Type" value={filters.type} onChange={e => setFilters(f => ({ ...f, type: e.target.value }))}>
            <option value="">Function</option>
            {types.map((t) => ( <option key={t} value={t}>{t}</option>))}
          </Form.Select>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col>
          {filters.department && (
            <Badge bg="secondary" className="me-2">
              {filters.department} <CloseButton onClick={() => removeFilter("department")} />
            </Badge>
          )}
          {filters.location && (
            <Badge bg="secondary" className="me-2">
              {filters.location} <CloseButton onClick={() => removeFilter("location")} />
            </Badge>
          )}
          {filters.type && (
            <Badge bg="secondary" className="me-2">
              {filters.type} <CloseButton onClick={() => removeFilter("type")} />
            </Badge>
          )}
          {(filters.department || filters.location || filters.type) && (
            <Button variant="link" size="sm" style={{ marginLeft: 8, padding: 0, verticalAlign: "middle" }} onClick={clearAllFilters}>
              Clear All
            </Button>
          )}
        </Col>
      </Row>

      {Object.keys(deptJobs).length === 0 && (
        <div className="text-muted py-5 text-center">No jobs found.</div>
      )}
      {Object.keys(deptJobs).map((section) => (
        <div key={section} className="mb-4">
          <h4 style={{ fontWeight: 600, borderBottom: "2px solid #294c89", display: "inline-block", marginBottom: 18}}>
            {section}
          </h4>
          {deptJobs[section].map((job) => (
            <Card key={job.id} className="mb-3 border-0" style={{ background: "#fafbff" }}>
              <Card.Body className="d-flex align-items-center justify-content-between">
                <div>
                  <div style={{ fontWeight: 600, fontSize: "1.1rem" }}> {job.title}</div>
                  <div style={{ color: "#555", fontSize: "0.98rem" }}>
                    {job.department} &nbsp;&nbsp; {job.location}
                    <Badge bg="secondary" className="ms-2">
                      {job.type}
                    </Badge>
                  </div>
                </div>
                <div>
                  <Button variant="outline-primary" className="me-3" size="sm" onClick={() => navigate(`/job/${job.id}`)}>
                    Apply
                  </Button>
                  <Button variant="link" size="sm" onClick={() => navigate(`/job/${job.id}`)}>
                    View
                  </Button>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>
      ))}
    </Container>
  );
}
