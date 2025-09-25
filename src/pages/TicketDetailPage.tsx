import React, { useState } from 'react';
import {
  Card,
  Nav,
  Button,
  Form,
  Badge,
  Collapse,
  InputGroup,
  Navbar
} from 'react-bootstrap';
import {
  Search,
  Edit,
  Mail,
  Phone,
  Calendar,
  CheckSquare,
  Plus,
  Paperclip,
  Brain,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

const TicketDetailPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('activity');
  const [aboutTicketOpen, setAboutTicketOpen] = useState(true);
  const [attachmentsOpen, setAttachmentsOpen] = useState(false);

  const tabs = ['activity','notes','emails','calls','tasks','meetings'];

  const renderMiddlePanel = () => {
    switch(activeTab) {
      case 'notes':
        return (
          <Form.Group className="mb-3">
            <Form.Label>Write Note</Form.Label>
            <Form.Control as="textarea" rows={3} placeholder="Type your note here..." />
            <Button variant="primary" size="sm" className="mt-2">Save Note</Button>
          </Form.Group>
        );
      case 'emails':
        return (
          <Form.Group className="mb-3">
            <Form.Label>Send Email</Form.Label>
            <Form.Control type="email" placeholder="Recipient Email" className="mb-2" />
            <Form.Control as="textarea" rows={3} placeholder="Type your email..." />
            <Button variant="primary" size="sm" className="mt-2">Send Email</Button>
          </Form.Group>
        );
      case 'calls':
        return (
          <Form.Group className="mb-3">
            <Form.Label>Log Call</Form.Label>
            <Form.Control as="textarea" rows={2} placeholder="Call details..." />
            <Button variant="primary" size="sm" className="mt-2">Save Call</Button>
          </Form.Group>
        );
      case 'tasks':
        return (
          <Form.Group className="mb-3">
            <Form.Label>Create Task</Form.Label>
            <Form.Control type="text" placeholder="Task title..." className="mb-2" />
            <Form.Control as="textarea" rows={2} placeholder="Task details..." />
            <Button variant="primary" size="sm" className="mt-2">Add Task</Button>
          </Form.Group>
        );
      case 'meetings':
        return (
          <Form.Group className="mb-3">
            <Form.Label>Schedule Meeting</Form.Label>
            <Form.Control type="text" placeholder="Meeting title..." className="mb-2" />
            <Form.Control type="datetime-local" className="mb-2" />
            <Form.Control as="textarea" rows={2} placeholder="Meeting agenda..." />
            <Button variant="primary" size="sm" className="mt-2">Schedule</Button>
          </Form.Group>
        );
      default:
        return (
          <div className="mb-3">
            <h6 className="fw-semibold">Recent Activities</h6>
            <p className="small text-muted">No new activities yet.</p>
          </div>
        );
    }
  };

  return (
    <div className="d-flex flex-column" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Header */}
      <Navbar bg="white" className="border-bottom px-3 py-3">
        <div className="d-flex align-items-center w-100">
          <span className="text-muted me-2">←</span>
          <Navbar.Brand className="mb-0 h5 fw-semibold me-3">Ticket Detail</Navbar.Brand>
          <Form className="d-flex">
            <InputGroup style={{ width: '500px' }}>
              <InputGroup.Text className="bg-white border-end-0">
                <Search size={16} className="text-muted" />
              </InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Search activities"
                className="border-start-0"
                style={{ boxShadow: 'none' }}
              />
            </InputGroup>
          </Form>
        </div>
      </Navbar>

      <div className="d-flex flex-grow-1">
        {/* Left Panel */}
        <div className="bg-white border-end p-4" style={{ width: '320px', overflowY: 'auto' }}>
          <h4 className="fw-bold text-dark mb-2">Payment Failure Issue</h4>
          <div className="d-flex align-items-center mb-4">
            <span className="text-muted me-2">Status:</span>
            <Badge bg="success" className="rounded-pill">New</Badge>
          </div>

          {/* Action Buttons */}
          <div className="d-flex flex-wrap gap-2 mb-4">
            {tabs.filter(t => t !== 'activity').map(tab => (
              <Button
                key={tab}
                variant={activeTab === tab ? 'primary' : 'outline-secondary'}
                size="sm"
                className="d-flex align-items-center justify-content-center"
                style={{ minWidth: '70px' }}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Button>
            ))}
          </div>

          {/* About Ticket */}
          <Card className="border mt-3">
            <Card.Header 
              className="bg-white border-bottom-0 d-flex align-items-center justify-content-between cursor-pointer"
              onClick={() => setAboutTicketOpen(!aboutTicketOpen)}
            >
              <h6 className="mb-0 fw-semibold">About this Ticket</h6>
              {aboutTicketOpen ? <ChevronDown size={16} className="text-muted" /> : <ChevronRight size={16} className="text-muted" />}
            </Card.Header>
            <Collapse in={aboutTicketOpen}>
              <Card.Body className="pt-0">
                <div className="mb-3">
                  <small className="fw-medium text-dark d-block">Ticket Description</small>
                  <small className="text-muted">Description goes here...</small>
                </div>
                <div className="mb-3">
                  <small className="fw-medium text-dark d-block">Ticket Owner</small>
                  <small className="text-muted">Jane Cooper</small>
                </div>
                <div className="mb-3">
                  <small className="fw-medium text-dark d-block">Priority</small>
                  <small className="text-muted">High</small>
                </div>
                <div>
                  <small className="fw-medium text-dark d-block">Created Date</small>
                  <small className="text-muted">04/08/2025 2:31 PM GMT+5:30</small>
                </div>
              </Card.Body>
            </Collapse>
          </Card>
        </div>

        {/* Middle Panel */}
        <div className="flex-grow-1 bg-white p-4" style={{ overflowY: 'auto' }}>
          <Nav variant="tabs" className="border-bottom mb-4">
            {tabs.map(tab => (
              <Nav.Item key={tab}>
                <Nav.Link 
                  active={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  className="border-0"
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </Nav.Link>
              </Nav.Item>
            ))}
          </Nav>
          {renderMiddlePanel()}
        </div>

        {/* Right Panel */}
        <div className="bg-white border-start p-4" style={{ width: '320px', overflowY: 'auto' }}>
          <Card className="mb-4 border">
            <Card.Body>
              <div className="d-flex align-items-center mb-3">
                <Brain size={20} className="text-primary me-2" />
                <h6 className="mb-0 fw-semibold">AI Ticket Summary</h6>
              </div>
              <p className="small text-muted mb-0">
                The ticket titled "Payment Failure Issue" currently has no associated conversation, call, or transcripts. 
              </p>
            </Card.Body>
          </Card>

          <Card className="border">
            <Card.Header 
              className="bg-white border-bottom-0 d-flex align-items-center justify-content-between cursor-pointer"
              onClick={() => setAttachmentsOpen(!attachmentsOpen)}
            >
              <div className="d-flex align-items-center">
                <Paperclip size={16} className="text-muted me-2" />
                <h6 className="mb-0 fw-semibold">Attachments</h6>
              </div>
              {attachmentsOpen ? <ChevronDown size={16} className="text-muted" /> : <ChevronRight size={16} className="text-muted" />}
            </Card.Header>
            <Collapse in={attachmentsOpen}>
              <Card.Body className="pt-0">
                <p className="small text-muted mb-3">
                  See the files attached to your activities or upload to this record.
                </p>
                <Button variant="link" size="sm" className="p-0 text-primary">
                  <Plus size={16} className="me-1" />
                  Add
                </Button>
              </Card.Body>
            </Collapse>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TicketDetailPage;
