'use client';

import { Play, AlertTriangle } from 'lucide-react';

export default function ExceptionsQueue({ exceptions, onReplay }) {
  if (!exceptions || exceptions.length === 0) {
    return (
      <div className="card">
        <div className="flex items-center gap-2 text-muted">
          <AlertTriangle size={16} />
          <span>No exceptions in queue.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="card" style={{ borderColor: 'var(--text-danger)' }}>
      <h2 className="flex items-center gap-2" style={{ color: 'var(--text-danger)' }}>
        <AlertTriangle size={16} />
        Routing Exceptions Queue
      </h2>
      <table className="data-table mt-4">
        <thead>
          <tr>
            <th>Lead</th>
            <th>Company</th>
            <th>Reason</th>
            <th>Time</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {exceptions.map(exc => (
            <tr key={exc.id}>
              <td>{exc.name}</td>
              <td>{exc.company}</td>
              <td><span className="badge danger">{exc.reason}</span></td>
              <td>{new Date(exc.created_at).toLocaleTimeString()}</td>
              <td>
                <button className="btn btn-secondary flex items-center gap-2" onClick={() => onReplay(exc.lead_id)}>
                  <Play size={12} />
                  Replay
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
