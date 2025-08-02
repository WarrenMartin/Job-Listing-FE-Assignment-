import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import jobs from "../data/jobs";
import { Container, Row, Col, Card, Button, Badge, ListGroup } from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.css';

const otherJobSections = [
  {
    title: "OTHER JOB OPENINGS",
    jobs: [
      { filter: j => j.title === "Quality Assurance Analyst" },
      { filter: j => j.title === "HR Manager" },
      { filter: j => j.title === "Project Manager" },
      { filter: j => j.title === "Technical Lead - Dot Net / React JS" }
    ]
  }
];

const social = [
  { icon: "bi-linkedin", url: "https://in.linkedin.com/", label: "LinkedIn" },
  { icon: "bi-facebook", url: "https://www.facebook.com/", label: "Facebook" },
  { icon: "bi-twitter", url: "https://x.com/", label: "Twitter" }
];

export default function JobDetails() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const job = jobs.find(j => String(j.id) === jobId);

  if (!job) {
    return (
      <Container className="py-5 text-center">
        <h4>Job not found</h4>
        <Button onClick={() => navigate(-1)}>Go Back</Button>
      </Container>
    );
  }

  return (
    <Container className="py-4" style={{ background: "#fff" }}>
      <Row>
        <Col md={8}>
          <div>
            <div style={{ fontWeight: "700", fontSize: 24, color: "#25396f", marginBottom: 5}}>
              {job.title}
            </div>
            <div className="mb-1" style={{ color: "#8189a1", fontSize: 16 }}>
              <i className="bi bi-geo-alt" /> {job.location} &nbsp;
              <span style={{ background: "#d6e3ff", color: "#1d478e", fontWeight: 700, fontSize: 14, borderRadius: 6, padding: "3px 11px", marginLeft: 2}}>{job.type?.toUpperCase()}</span>
            </div>
            <div style={{ color: "#cfd6e0", borderBottom: "2px solid #e9edf5", margin: "12px 0" }} />
            <Button variant="primary" size="md" style={{ background: "#4476da", border: "none", minWidth: 120, fontWeight: 700, letterSpacing: 1, marginBottom: 22 }}>
              Apply
            </Button>

            <div style={{ fontWeight: 600, fontSize: "1.14rem", marginBottom: 6 }}>
              Looking for React / Angular Experts.
            </div>
            <div className="mb-3" style={{ color: "#50567a", fontSize: 17 }}>
              {job.description}
            </div>

            <div style={{ fontWeight: 700, color: "#25396f", fontSize: "1.02rem", marginBottom: 4 }}>
              Requirements:
            </div>
            <ul style={{ marginLeft: 0, paddingLeft: 20, color: "#232b44", fontSize: 16, marginBottom: 16 }}>
              {(job.requirements || []).map((req, i) =>
                <li key={i} style={{ marginBottom: 4 }}>{req}</li>
              )}
            </ul>
            <div style={{ fontWeight: 700, color: "#25396f", fontSize: "1.02rem", marginBottom: 4 }}>
              Bonus Points if:
            </div>
            <ul style={{ marginLeft: 0, paddingLeft: 20, color: "#232b44", fontSize: 16, marginBottom: 16 }}>
              {(job.bonusPoints || []).map((bonus, i) =>
                <li key={i} style={{ marginBottom: 4 }}>{bonus}</li>
              )}
            </ul>
          </div>
        </Col>
       
        
        <Col md={4}>
          <Card className="mb-3" style={{ border: "none", background: "transparent" }}>
            <Card.Body style={{ padding: 20, background: "#fafbff", borderRadius: 12 }}>
              <div style={{ fontWeight: 700, color: "#294c89", fontSize: "1.13rem", marginBottom: 18, letterSpacing: 0.6}}>
                OTHER JOB OPENINGS
              </div>

              {otherJobSections.map((section, idx) =>
                <div key={idx}>
                  {section.title && <div style={{ fontSize: 16, fontWeight: 700, color: "#294c89", marginBottom: 6 }}>
                  </div>}
                  <ListGroup variant="flush">
                    {section.jobs.map(({ filter }, i) => {
                      const oj = jobs.find(filter);
                      if (!oj) return null;
                      return (
                        <ListGroup.Item key={oj.id} action style={{ border: "none", borderRadius: 4, padding: "12px 4px 6px 4px", background: "transparent", marginBottom: 5, fontSize: 15, color: "#2a3756"}} onClick={() => navigate(`/job/${oj.id}`)}>
                          <span style={{ fontWeight: 600, color: "#25396f" }}>{oj.title}</span>
                          <div className="small text-muted" style={{ color: "#6e768e" }}>{oj.department} <span>•</span> {oj.location}</div>
                        </ListGroup.Item>
                      );
                    })}
                  </ListGroup>
                </div>
              )}
            </Card.Body>
          </Card>

          <Card className="mb-3" style={{ border: "none", background: "transparent" }}>
            <Card.Body style={{ padding: 18, background: "#fff", borderRadius: 10, textAlign: "center" }}>
              <div style={{ color: "#8189a1", fontWeight: 600, fontSize: 15, marginBottom: 12 }}>SHARE JOB OPENINGS</div>
              <div style={{ display: "flex",gap: "22px",justifyContent: "center",alignItems: "center"}}>
                {social.map(soc => (
                  <a key={soc.icon} href={soc.url} target="_blank" rel="noopener noreferrer" title={soc.label}
                    style={{ color: "#294c89", fontSize: 26, textDecoration: "none", transition: "color 0.14s"}}>
                    <i className={`bi ${soc.icon}`}></i>
                  </a>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
