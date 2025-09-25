import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface CreateTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (ticketData: any) => void;
}

const CreateTicketModal: React.FC<CreateTicketModalProps> = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: '',
    source: '',
    priority: '',
    owner: ''
  });

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.status && formData.priority && formData.owner) {
      onSave(formData);
      setFormData({ name: '', description: '', status: '', source: '', priority: '', owner: '' });
      onClose();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (!isOpen) return null;

  return (
    <div
      className="modal d-block"
      tabIndex={-1}
      style={{ background: 'rgba(0,0,0,0.5)', zIndex: 1050 }}
    >
      <div
        className="modal-dialog"
        style={{
          position: 'fixed',
          right: 0,
          top: 0,
          height: '100vh',
          margin: 0,
          width: '100%',
          maxWidth: '400px', // Desktop width
        }}
      >
        <div className="modal-content h-100 d-flex flex-column">
          {/* Header */}
          <div className="modal-header border-bottom">
            <h2 className="h5 fw-semibold mb-0">Create Ticket</h2>
            <button
              type="button"
              className="btn btn-link p-0 text-secondary"
              onClick={onClose}
              aria-label="Close"
            >
              <X style={{ width: 20, height: 20 }} />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="d-flex flex-column flex-grow-1">
            {/* Scrollable Fields */}
            <div className="flex-grow-1 overflow-auto p-4">
              <div className="mb-3">
                <label className="form-label">
                  Ticket Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter"
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter"
                  rows={4}
                  className="form-control"
                />
              </div>

              <div className="row g-3">
                <div className="col-6">
                  <label className="form-label">
                    Ticket Status <span className="text-danger">*</span>
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">Choose</option>
                    <option value="new">New</option>
                    <option value="waiting-on-contact">Waiting on contact</option>
                    <option value="waiting-on-us">Waiting on us</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
                <div className="col-6">
                  <label className="form-label">
                    Source <span className="text-danger">*</span>
                  </label>
                  <select
                    name="source"
                    value={formData.source}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">Choose</option>
                    <option value="chat">Chat</option>
                    <option value="email">Email</option>
                    <option value="phone">Phone</option>
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Priority <span className="text-danger">*</span>
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">Choose</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Ticket Owner <span className="text-danger">*</span>
                </label>
                <select
                  name="owner"
                  value={formData.owner}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">Choose</option>
                  <option value="Jane Cooper">Jane Cooper</option>
                  <option value="Wade Warren">Wade Warren</option>
                  <option value="Brooklyn Simmons">Brooklyn Simmons</option>
                  <option value="Leslie Alexander">Leslie Alexander</option>
                  <option value="Jenny Wilson">Jenny Wilson</option>
                  <option value="Guy Hawkins">Guy Hawkins</option>
                </select>
              </div>
            </div>

            {/* Buttons */}
            <div className="d-flex gap-2 p-4 border-top mt-auto">
              <button type="button" onClick={onClose} className="btn btn-outline-secondary flex-fill">
                Cancel
              </button>
              <button type="submit" className="btn btn-primary flex-fill">
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateTicketModal;
