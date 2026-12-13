'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  MobilityRequest,
  StaffRequest,
  ContactMessage,
  RequestStatus,
} from '@/types/database';
import { ArrowLeft, Lock, RefreshCw, Users, Briefcase, Mail, Sparkles } from 'lucide-react';
import OutreachAgentPanel from '@/components/OutreachAgentPanel';

const STATUS_BADGE: Record<RequestStatus, string> = {
  new: 'bg-amber-100 text-amber-900',
  reviewing: 'bg-sky-100 text-sky-900',
  confirmed: 'bg-emerald-100 text-emerald-900',
  archived: 'bg-slate-200 text-slate-700',
};

export default function AdminPage() {
  const [pin, setPin] = useState('');
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<'learners' | 'staff' | 'contacts' | 'outreach'>('outreach');

  const [learners, setLearners] = useState<MobilityRequest[]>([]);
  const [staff, setStaff] = useState<StaffRequest[]>([]);
  const [contacts, setContacts] = useState<ContactMessage[]>([]);

  async function loadData(adminPin: string) {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin', {
        headers: { 'x-admin-pin': adminPin },
      });
      if (res.status === 401) {
        setError('Invalid Admin PIN. (Default demo PIN: salento2026)');
        setAuthed(false);
        return;
      }
      const data = await res.json();
      setLearners(data.learners || []);
      setStaff(data.staff || []);
      setContacts(data.contacts || []);
      setAuthed(true);
    } catch {
      setError('Failed to connect to admin API.');
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(
    type: 'learner' | 'staff' | 'contact',
    id: number,
    status: RequestStatus
  ) {
    await fetch('/api/admin', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-pin': pin,
      },
      body: JSON.stringify({ type, id, status }),
    });
    loadData(pin);
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-salento-sand flex items-center justify-center p-4">
        <div className="bg-white max-w-md w-full rounded-3xl p-8 shadow-xl border border-slate-200 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-salento-navy text-white flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-extrabold text-salento-navy">Salento Dream Backoffice</h1>
            <p className="text-xs text-slate-500">
              Coordinator area for VET Learners, Staff Mobility & Contact Desk.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              loadData(pin);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                Admin PIN
              </label>
              <input
                type="password"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter PIN (default: salento2026)"
                className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
              />
            </div>

            {error && (
              <p className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 p-3 rounded-xl">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-salento-navy text-white font-extrabold text-sm rounded-xl hover:bg-salento-blue transition cursor-pointer"
            >
              {loading ? 'Verifying...' : 'Unlock Dashboard'}
            </button>
          </form>

          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-salento-navy"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Public Portal
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-salento-navy text-white py-5 px-4 sm:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/10 hover:bg-white/20 px-3 py-2 rounded-xl transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Portal
            </Link>
            <div>
              <h1 className="text-lg font-extrabold">Salento Dream • Coordinator Backoffice</h1>
              <p className="text-xs text-slate-300">Manage incoming Erasmus+ mobility proposals</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => loadData(pin)}
            className="inline-flex items-center gap-1.5 text-xs font-bold bg-salento-gold text-salento-dark px-4 py-2 rounded-xl hover:bg-yellow-400 transition cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => setTab('outreach')}
            className={`p-5 rounded-2xl border-2 text-left transition cursor-pointer ${
              tab === 'outreach'
                ? 'bg-white border-salento-blue shadow-md'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">Agente Aziende</span>
              <Sparkles className="w-5 h-5 text-salento-gold" />
            </div>
            <p className="text-lg font-extrabold text-salento-navy mt-2">Arrivi &amp; Email</p>
          </button>

          <button
            type="button"
            onClick={() => setTab('learners')}
            className={`p-5 rounded-2xl border-2 text-left transition cursor-pointer ${
              tab === 'learners'
                ? 'bg-white border-salento-blue shadow-md'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">VET Learner Requests</span>
              <Users className="w-5 h-5 text-salento-blue" />
            </div>
            <p className="text-3xl font-extrabold text-salento-navy mt-2">{learners.length}</p>
          </button>

          <button
            type="button"
            onClick={() => setTab('staff')}
            className={`p-5 rounded-2xl border-2 text-left transition cursor-pointer ${
              tab === 'staff'
                ? 'bg-white border-salento-blue shadow-md'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">Staff Mobility</span>
              <Briefcase className="w-5 h-5 text-salento-gold" />
            </div>
            <p className="text-3xl font-extrabold text-salento-navy mt-2">{staff.length}</p>
          </button>

          <button
            type="button"
            onClick={() => setTab('contacts')}
            className={`p-5 rounded-2xl border-2 text-left transition cursor-pointer ${
              tab === 'contacts'
                ? 'bg-white border-salento-blue shadow-md'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">Contact Messages</span>
              <Mail className="w-5 h-5 text-salento-terra" />
            </div>
            <p className="text-3xl font-extrabold text-salento-navy mt-2">{contacts.length}</p>
          </button>
        </div>

        {/* Outreach Agent */}
        {tab === 'outreach' && <OutreachAgentPanel adminPin={pin} />}

        {/* Tables */}
        {tab === 'learners' && (
          <div className="space-y-4">
            {learners.map((req) => (
              <div
                key={req.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col lg:flex-row justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-extrabold text-salento-navy">{req.sending_school}</h3>
                    <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full font-bold">
                      {req.country}
                    </span>
                    <span
                      className={`text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full ${
                        STATUS_BADGE[req.status || 'new']
                      }`}
                    >
                      {req.status || 'new'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    <strong>Tutor:</strong> {req.tutor_name} ({req.tutor_email}) •{' '}
                    <strong>Learners:</strong> {req.trainee_count} • <strong>Dates:</strong>{' '}
                    {req.start_date} → {req.end_date} • <strong>OLS:</strong> {req.ols_level}
                  </p>
                  {req.selected_host_name && (
                    <p className="text-xs font-semibold text-salento-blue">
                      Host: {req.selected_host_name}
                    </p>
                  )}
                  <p className="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    {req.notes}
                  </p>
                </div>

                <div className="flex items-start gap-2 shrink-0">
                  <select
                    value={req.status || 'new'}
                    onChange={(e) =>
                      req.id &&
                      handleStatusChange('learner', req.id, e.target.value as RequestStatus)
                    }
                    className="border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold bg-white outline-none"
                  >
                    <option value="new">New</option>
                    <option value="reviewing">Reviewing</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'staff' && (
          <div className="space-y-4">
            {staff.map((req) => (
              <div
                key={req.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col lg:flex-row justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-extrabold text-salento-navy">{req.sending_institution}</h3>
                    <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full font-bold">
                      {req.country}
                    </span>
                    <span
                      className={`text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full ${
                        STATUS_BADGE[req.status || 'new']
                      }`}
                    >
                      {req.status || 'new'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    <strong>Applicant:</strong> {req.applicant_name} ({req.applicant_email}) •{' '}
                    <strong>Participants:</strong> {req.participants_count} • <strong>Dates:</strong>{' '}
                    {req.preferred_dates}
                  </p>
                  {req.program_title && (
                    <p className="text-xs font-semibold text-salento-blue">
                      Program: {req.program_title}
                    </p>
                  )}
                  <p className="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    {req.objectives || 'No additional objectives specified.'}
                  </p>
                </div>

                <div className="flex items-start gap-2 shrink-0">
                  <select
                    value={req.status || 'new'}
                    onChange={(e) =>
                      req.id && handleStatusChange('staff', req.id, e.target.value as RequestStatus)
                    }
                    className="border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold bg-white outline-none"
                  >
                    <option value="new">New</option>
                    <option value="reviewing">Reviewing</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'contacts' && (
          <div className="space-y-4">
            {contacts.map((msg) => (
              <div
                key={msg.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col lg:flex-row justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-extrabold text-salento-navy">{msg.subject}</h3>
                    <span
                      className={`text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full ${
                        STATUS_BADGE[msg.status || 'new']
                      }`}
                    >
                      {msg.status || 'new'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    <strong>From:</strong> {msg.name} — {msg.school} ({msg.email})
                  </p>
                  <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    {msg.message}
                  </p>
                </div>

                <div className="flex items-start gap-2 shrink-0">
                  <select
                    value={msg.status || 'new'}
                    onChange={(e) =>
                      msg.id &&
                      handleStatusChange('contact', msg.id, e.target.value as RequestStatus)
                    }
                    className="border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold bg-white outline-none"
                  >
                    <option value="new">New</option>
                    <option value="reviewing">Reviewing</option>
                    <option value="confirmed">Replied</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
