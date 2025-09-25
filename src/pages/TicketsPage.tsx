import React, { useState } from 'react';


import { Plus, Download, Edit, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import CreateTicketModal from '../components/CreateTicketModal.tsx';
import { format } from 'date-fns';

interface Ticket {
  id: string;
  name: string;
  status: 'new' | 'waiting-on-contact' | 'waiting-on-us' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  source: 'chat' | 'email' | 'phone';
  owner: {
    name: string;
    avatar: string;
  };
  createdDate: Date;
}

const TicketsPage = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [ticketToDelete, setTicketToDelete] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [ownerFilter, setOwnerFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [tickets, setTickets] = useState<Ticket[]>([
    {
      id: '1',
      name: 'Payment Failure Issue',
      status: 'waiting-on-contact',
      priority: 'high',
      source: 'chat',
      owner: { name: 'Jane Cooper', avatar: 'JC' },
      createdDate: new Date('2025-04-08T14:35:00'),
    },
    {
      id: '2',
      name: 'Product Inquiry',
      status: 'waiting-on-us',
      priority: 'medium',
      source: 'email',
      owner: { name: 'Wade Warren', avatar: 'WW' },
      createdDate: new Date('2025-04-08T14:35:00'),
    },
    {
      id: '3',
      name: 'Subscription Upgrade',
      status: 'new',
      priority: 'high',
      source: 'chat',
      owner: { name: 'Brooklyn Simmons', avatar: 'BS' },
      createdDate: new Date('2025-04-08T14:35:00'),
    },
    {
      id: '4',
      name: 'Refund Request - Order #456',
      status: 'new',
      priority: 'low',
      source: 'phone',
      owner: { name: 'Leslie Alexander', avatar: 'LA' },
      createdDate: new Date('2025-04-08T14:35:00'),
    },
  ]);

  const handleCreateTicket = (ticketData: any) => {
    const newTicket: Ticket = {
      id: Date.now().toString(),
      name: ticketData.name,
      status: ticketData.status,
      priority: ticketData.priority,
      source: ticketData.source,
      owner: {
        name: ticketData.owner,
        avatar: ticketData.owner
          .split(' ')
          .map((n: string) => n[0])
          .join(''),
      },
      createdDate: new Date(),
    };
    setTickets([newTicket, ...tickets]);
  };

  const handleDeleteClick = (id: string) => {
    setTicketToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDeleteTicket = () => {
    if (ticketToDelete) {
      setTickets(tickets.filter((ticket) => ticket.id !== ticketToDelete));
    }
    setShowDeleteModal(false);
    setTicketToDelete(null);
  };

  const filteredTickets = tickets.filter((ticket) => {
    return (
      ticket.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (statusFilter === '' || ticket.status === statusFilter) &&
      (ownerFilter === '' || ticket.owner.name === ownerFilter) &&
      (priorityFilter === '' || ticket.priority === priorityFilter) &&
      (sourceFilter === '' || ticket.source === sourceFilter)
    );
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTickets = filteredTickets.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="container py-4">
 <style jsx>{`
        .custom-thead {
          background-color: #007bff !important;
          color: white !important;
        }
        .custom-thead th {
          background-color: #007bff !important;
          border-color: rgba(255, 255, 255, 0.2) !important;
          color: white !important;
        }
        // .status-new { color: #28a745; font-weight: 500; }
        // .status-waiting-on-contact { color: #ffc107; font-weight: 500; }
        // .status-waiting-on-us { color: #fd7e14; font-weight: 500; }
        // .status-closed { color: #6c757d; font-weight: 500; }
        // .priority-low { color: #28a745; font-weight: 500; }
        // .priority-medium { color: #ffc107; font-weight: 500; }
        // .priority-high { color: #fd7e14; font-weight: 500; }
        // .priority-critical { color: #dc3545; font-weight: 500; }
      `}</style>




    <div className="container py-4">
      {/* Header Actions */}
      <div className="d-flex align-items-center justify-content-between mb-3 ">
        <h1 className="h4 fw-bold text-dark">Tickets</h1>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary d-flex align-items-center">
            <Download className="me-2" />
            Import
          </button>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn btn-primary d-flex align-items-center"
          >
            <Plus className="me-2" />
            Create
          </button>
        </div>
      </div>

      {/* Search + Pagination */}
      <div className="bg-white p-3 rounded shadow-sm border mb-3">
  <div className="d-flex justify-content-between align-items-center">
    <input
      type="text"
      placeholder="Search phone, name, city"
      className="form-control"
      style={{ backgroundColor: '#f1f3f5', width: '280px' }}
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
    <nav aria-label="Pagination">
      <ul className="pagination mb-0">
        {/* Previous */}
        <li className="page-item">
          <button
            className="page-link"
            onClick={() =>
              setCurrentPage(currentPage === 1 ? totalPages : currentPage - 1)
            }
          >
            Previous
          </button>
        </li>

        {/* Always show first 3 pages */}
        {[1, 2, 3].map((page) => (
          <li
            key={page}
            className={`page-item${currentPage === page ? ' active' : ''}`}
          >
            <button className="page-link" onClick={() => setCurrentPage(page)}>
              {page}
            </button>
          </li>
        ))}

        {/* Ellipsis */}
        {currentPage > 3 && currentPage < totalPages - 2 && (
          <li className="page-item disabled">
            <span className="page-link">…</span>
          </li>
        )}

        {/* Always show last 2 pages */}
        {[totalPages - 1, totalPages].map((page) => (
          <li
            key={page}
            className={`page-item${currentPage === page ? ' active' : ''}`}
          >
            <button className="page-link" onClick={() => setCurrentPage(page)}>
              {page}
            </button>
          </li>
        ))}

        {/* Next */}
        <li className="page-item">
          <button
            className="page-link"
            onClick={() =>
              setCurrentPage(currentPage === totalPages ? 1 : currentPage + 1)
            }
          >
            Next
          </button>
        </li>
      </ul>
    </nav>
  </div>
</div>


      {/* Filters */}
      <div className="bg-white p-3 rounded shadow-sm border mb-3">
  <div className="row g-2">
    <div className="col-auto">
      <select
        value={ownerFilter}
        onChange={(e) => setOwnerFilter(e.target.value)}
        className="form-select w-auto"
      >
        <option value="">Ticket Owner</option>
        <option value="Jane Cooper">Jane Cooper</option>
        <option value="Wade Warren">Wade Warren</option>
        <option value="Brooklyn Simmons">Brooklyn Simmons</option>
        <option value="Leslie Alexander">Leslie Alexander</option>
      </select>
    </div>
    <div className="col-auto">
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="form-select w-auto"
      >
        <option value="">Ticket Status</option>
        <option value="new">New</option>
        <option value="waiting-on-contact">Waiting on contact</option>
        <option value="waiting-on-us">Waiting on us</option>
        <option value="closed">Closed</option>
      </select>
    </div>
    <div className="col-auto">
      <select
        value={sourceFilter}
        onChange={(e) => setSourceFilter(e.target.value)}
        className="form-select w-auto"
      >
        <option value="">Source</option>
        <option value="chat">Chat</option>
        <option value="email">Email</option>
        <option value="phone">Phone</option>
      </select>
    </div>
    <div className="col-auto">
      <select
        value={priorityFilter}
        onChange={(e) => setPriorityFilter(e.target.value)}
        className="form-select w-auto"
      >
        <option value="">Priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
        <option value="critical">Critical</option>
      </select>
    </div>
    <div className="col-auto">
      <input
        type="date"
        className="form-control w-auto"
        placeholder="Created Date"
      />
    </div>
  </div>
</div>


      {/* Tickets Table */}
      <div className="bg-dark rounded shadow-sm border overflow-auto">
        <table className="table table-hover align-middle mb-0">
          <thead className="custom-thead">
    <tr>
      <th scope="col">
        <input type="checkbox" className="form-check-input" />
      </th>
      <th scope="col">Ticket Name</th>
      <th scope="col">Ticket Status</th>
      <th scope="col">Priority</th>
      <th scope="col">Source</th>
      <th scope="col">Ticket Owner</th>
      <th scope="col">Created Date</th>
      <th scope="col">Actions</th>
    </tr>
  </thead>

          <tbody style={{ color: '#000' }}>
            {paginatedTickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>
                  <input type="checkbox" className="form-check-input" />
                </td>
                <td>
                  <Link
                    to={`/tickets/${ticket.id}`}
                    className="fw-medium text-dark text-decoration-none"
                  >
                    {ticket.name}
                  </Link>
                </td>
                <td className="text-capitalize">
                  {ticket.status.replace('-', ' ')}
                </td>
                <td className="text-capitalize">{ticket.priority}</td>
                <td className="text-capitalize">{ticket.source}</td>
                <td>
                  <div className="d-flex align-items-center">
                    <div
                      className="rounded-circle bg-light border d-flex align-items-center justify-content-center me-2"
                      style={{ width: 32, height: 32 }}
                    >
                      <span className="small fw-medium text-dark">
                        {ticket.owner.avatar}
                      </span>
                    </div>
                    <span className="small text-dark">{ticket.owner.name}</span>
                  </div>
                </td>
                <td className="small">
                  {format(ticket.createdDate, 'MMM d, yyyy h:mm a')}
                </td>
                <td>
                  <div className="d-flex gap-2">
                    <button className="btn btn-link p-0 text-primary">
                      <Edit className="me-1" />
                    </button>
                    <button
                      onClick={() => handleDeleteClick(ticket.id)}
                      className="btn btn-link p-0 text-danger"
                    >
                      <Trash2 className="me-1" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create Ticket Modal */}
      <CreateTicketModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSave={handleCreateTicket}
      />

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal show d-block" tabIndex={-1}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title text-danger">Delete Ticket</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>
                  Are you sure you want to delete this ticket? This action
                  cannot be undone.
                </p>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={confirmDeleteTicket}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </div>
  );
};

export default TicketsPage;
