'use client';

import { useEffect, useState, useRef } from 'react';
import {
  Language,
  HostCompany,
  CulturalActivity,
  StaffProgram,
} from '@/types/database';
import { t, activityKeyMap } from '@/lib/i18n';
import { Search, CheckCircle2, MapPin, Users, Clock, Sparkles } from 'lucide-react';

interface MobilityPortalProps {
  lang: Language;
}

export function MobilityPortal({ lang }: MobilityPortalProps) {
  const [activeTab, setActiveTab] = useState<'learners' | 'staff'>('learners');
  const [companies, setCompanies] = useState<HostCompany[]>([]);
  const [activities, setActivities] = useState<CulturalActivity[]>([]);
  const [staffPrograms, setStaffPrograms] = useState<StaffProgram[]>([]);
  const [loading, setLoading] = useState(true);
  const [dataSource, setDataSource] = useState<'supabase' | 'demo'>('demo');

  // Filters
  const [sectorFilter, setSectorFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [staffFilter, setStaffFilter] = useState<'ALL' | 'course' | 'job_shadowing'>('ALL');

  // Learner selection & form
  const [selectedCompany, setSelectedCompany] = useState<HostCompany | null>(null);
  const [targetSector, setTargetSector] = useState<string>('');
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [learnerForm, setLearnerForm] = useState({
    sendingSchool: '',
    country: '',
    tutorName: '',
    tutorEmail: '',
    startDate: '',
    endDate: '',
    traineeCount: 2,
    olsLevel: 'A2 (Elementary)',
    accomType: 'Independent Suites / Residence',
    notes: '',
  });
  const [learnerSubmitting, setLearnerSubmitting] = useState(false);
  const [learnerStatus, setLearnerStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Staff selection & form
  const [selectedProgram, setSelectedProgram] = useState<StaffProgram | null>(null);
  const [staffForm, setStaffForm] = useState({
    institution: '',
    country: '',
    applicantName: '',
    applicantEmail: '',
    count: 1,
    dates: '',
    objectives: '',
  });
  const [staffSubmitting, setStaffSubmitting] = useState(false);
  const [staffStatus, setStaffStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const learnerFormRef = useRef<HTMLDivElement>(null);
  const staffFormRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadCatalog() {
      try {
        const res = await fetch('/api/catalog');
        const data = await res.json();
        setCompanies(data.companies || []);
        setActivities(data.activities || []);
        setStaffPrograms(data.staffPrograms || []);
        setDataSource(data.source || 'demo');
      } catch (err) {
        console.error('Failed to load catalog:', err);
      } finally {
        setLoading(false);
      }
    }
    loadCatalog();
  }, []);

  const filteredCompanies = companies.filter((c) => {
    const matchesSector = sectorFilter === 'ALL' || c.sectors?.name === sectorFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.location.toLowerCase().includes(q) ||
      (c.description || '').toLowerCase().includes(q);
    return matchesSector && matchesQuery;
  });

  const filteredStaff = staffPrograms.filter((p) =>
    staffFilter === 'ALL' ? true : p.type === staffFilter
  );

  function toggleActivity(title: string) {
    setSelectedActivities((prev) =>
      prev.includes(title) ? prev.filter((a) => a !== title) : [...prev, title]
    );
  }

  function handleSelectCompany(company: HostCompany) {
    setSelectedCompany(company);
    learnerFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function handleSelectProgram(program: StaffProgram) {
    setSelectedProgram(program);
    staffFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  async function handleLearnerSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!targetSector && !selectedCompany) {
      setLearnerStatus({
        type: 'error',
        text: 'Please select a target vocational sector first.',
      });
      return;
    }

    setLearnerSubmitting(true);
    setLearnerStatus(null);
    try {
      const res = await fetch('/api/requests/learners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...learnerForm,
          sectorName: targetSector || selectedCompany?.sectors?.name || 'General VET',
          selectedHostId: selectedCompany ? selectedCompany.id : null,
          selectedHostName: selectedCompany
            ? `${selectedCompany.name} (${selectedCompany.location})`
            : undefined,
          sectorId: selectedCompany ? selectedCompany.sector_id : 1,
          activities: selectedActivities,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setLearnerStatus({ type: 'success', text: t(lang, 'learner_success') });
        setLearnerForm({
          sendingSchool: '',
          country: '',
          tutorName: '',
          tutorEmail: '',
          startDate: '',
          endDate: '',
          traineeCount: 2,
          olsLevel: 'A2 (Elementary)',
          accomType: 'Independent Suites / Residence',
          notes: '',
        });
        setSelectedCompany(null);
        setSelectedActivities([]);
      } else {
        setLearnerStatus({ type: 'error', text: data.error || 'Submission failed.' });
      }
    } catch {
      setLearnerStatus({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setLearnerSubmitting(false);
    }
  }

  async function handleStaffSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedProgram) {
      setStaffStatus({
        type: 'error',
        text: 'Please select a Course or Job Shadowing program from the cards above first.',
      });
      return;
    }

    setStaffSubmitting(true);
    setStaffStatus(null);
    try {
      const res = await fetch('/api/requests/staff', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...staffForm,
          programId: selectedProgram.id,
          programTitle: `${selectedProgram.title} (${selectedProgram.location})`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStaffStatus({ type: 'success', text: t(lang, 'staff_success') });
        setStaffForm({
          institution: '',
          country: '',
          applicantName: '',
          applicantEmail: '',
          count: 1,
          dates: '',
          objectives: '',
        });
        setSelectedProgram(null);
      } else {
        setStaffStatus({ type: 'error', text: data.error || 'Submission failed.' });
      }
    } catch {
      setStaffStatus({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setStaffSubmitting(false);
    }
  }

  return (
    <section id="portal" className="pt-20 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
      {/* Header & Tabs */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="text-xs uppercase font-extrabold tracking-widest text-salento-blue">
          {t(lang, 'portal_badge')}
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-salento-navy mt-1">
          {t(lang, 'portal_title')}
        </h2>
        <p className="text-slate-600 text-sm sm:text-base mt-2">{t(lang, 'portal_subtitle')}</p>

        <div className="inline-flex flex-wrap justify-center p-1.5 bg-slate-200/80 rounded-2xl mt-8 shadow-inner gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('learners')}
            className={`px-6 py-2.5 rounded-xl font-extrabold text-sm transition-all duration-300 cursor-pointer ${
              activeTab === 'learners'
                ? 'bg-white text-salento-navy shadow-md'
                : 'text-slate-600 hover:text-salento-navy'
            }`}
          >
            🎓 {t(lang, 'tab_learners')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('staff')}
            className={`px-6 py-2.5 rounded-xl font-extrabold text-sm transition-all duration-300 cursor-pointer ${
              activeTab === 'staff'
                ? 'bg-white text-salento-navy shadow-md'
                : 'text-slate-600 hover:text-salento-navy'
            }`}
          >
            💼 {t(lang, 'tab_staff')}
          </button>
        </div>
      </div>

      {/* ==================== TAB 1: LEARNERS ==================== */}
      {activeTab === 'learners' && (
        <div>
          {/* Filter Bar */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <label
                htmlFor="sectorFilter"
                className="text-xs sm:text-sm font-bold text-slate-700 uppercase tracking-wider"
              >
                {t(lang, 'sector_filter_lbl')}
              </label>
              <select
                id="sectorFilter"
                value={sectorFilter}
                onChange={(e) => setSectorFilter(e.target.value)}
                className="border border-slate-300 rounded-xl px-3 py-2 text-sm bg-slate-50 font-medium focus:ring-2 focus:ring-salento-blue outline-none"
              >
                <option value="ALL">{t(lang, 'sector_all')}</option>
                <option value="Tourism & Hospitality">Tourism & Hospitality</option>
                <option value="Agri-Food & Gastronomy">Agri-Food & Gastronomy</option>
                <option value="IT & Digital Transformation">IT & Digital Transformation</option>
                <option value="Crafts & Local Services">Crafts & Local Services</option>
              </select>

              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t(lang, 'search_placeholder')}
                  className="pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-sm bg-slate-50 focus:ring-2 focus:ring-salento-blue outline-none w-52 sm:w-64"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
                {loading
                  ? 'Loading...'
                  : `${filteredCompanies.length} ${t(lang, 'verified_partners_suffix')}`}
              </span>
              {dataSource === 'supabase' && (
                <span className="text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                  Live DB
                </span>
              )}
            </div>
          </div>

          {/* Company Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {loading ? (
              <div className="col-span-full py-10 text-center text-slate-400 text-sm">
                Loading verified host companies...
              </div>
            ) : filteredCompanies.length === 0 ? (
              <div className="col-span-full py-10 text-center text-slate-400 text-sm">
                No partner companies found matching your filters.
              </div>
            ) : (
              filteredCompanies.map((c) => {
                const isSelected = selectedCompany?.id === c.id;
                const sectorName = c.sectors?.name || 'General Sector';
                return (
                  <div
                    key={c.id}
                    onClick={() => handleSelectCompany(c)}
                    className={`bg-white rounded-2xl p-5 transition-all duration-300 cursor-pointer flex flex-col justify-between group border-2 ${
                      isSelected
                        ? 'border-salento-blue ring-2 ring-salento-blue/20 shadow-lg'
                        : 'border-slate-200 hover:border-salento-blue hover:shadow-lg'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="font-extrabold text-base text-salento-navy group-hover:text-salento-blue transition-colors">
                          {c.name}
                        </h4>
                        <span className="text-[10px] uppercase font-bold tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full shrink-0">
                          {sectorName}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 font-semibold mb-3">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-salento-terra" />
                          {c.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-salento-blue" />
                          Max {c.max_trainees} trainees
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mb-3">{c.description}</p>
                    </div>
                    <div className="border-t border-slate-100 pt-3 mt-2 flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium truncate max-w-[190px]">
                        📋 {c.tasks || 'Work-based training'}
                      </span>
                      {isSelected ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-extrabold">
                          <CheckCircle2 className="w-4 h-4" /> {t(lang, 'selected_badge')}
                        </span>
                      ) : (
                        <span className="text-salento-blue font-bold group-hover:translate-x-1 transition-transform">
                          {t(lang, 'select_btn')} ➔
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Cultural Activities Picker */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 mb-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-200 pb-4 mb-6">
              <div>
                <h3 className="text-xl font-extrabold text-salento-navy flex items-center gap-2">
                  <span>🏛️</span>
                  <span>{t(lang, 'activities_title')}</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{t(lang, 'activities_subtitle')}</p>
              </div>
              <div className="flex items-center gap-2">
                {selectedActivities.length > 0 && (
                  <span className="text-xs font-extrabold text-white bg-salento-blue px-3 py-1 rounded-full">
                    {selectedActivities.length} selected
                  </span>
                )}
                <span className="text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                  {t(lang, 'activities_badge')}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activities.map((act) => {
                const mapping = activityKeyMap[act.title];
                const displayTitle = mapping ? t(lang, mapping.title) : act.title;
                const displayDesc = mapping ? t(lang, mapping.desc) : act.description;
                const checked = selectedActivities.includes(act.title);

                return (
                  <label
                    key={act.id}
                    className={`flex items-start gap-3 p-3.5 rounded-2xl border-2 cursor-pointer transition ${
                      checked
                        ? 'border-salento-gold bg-amber-50/70'
                        : 'border-slate-200 bg-salento-sand hover:border-amber-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleActivity(act.title)}
                      className="mt-1 w-4 h-4 accent-salento-blue rounded"
                    />
                    <div className="text-xs">
                      <div className="flex items-center gap-1.5 font-bold text-salento-navy">
                        <span>{act.icon || '📍'}</span>
                        <span>{displayTitle}</span>
                      </div>
                      <p className="text-slate-500 mt-0.5 leading-relaxed">{displayDesc}</p>
                      <span className="inline-flex items-center gap-1 mt-1.5 text-[10px] text-amber-900 font-semibold bg-amber-100 px-2 py-0.5 rounded">
                        <Clock className="w-3 h-3" /> {act.duration} • {act.location}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Learner Proposal Form */}
          <div
            ref={learnerFormRef}
            className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-slate-200"
          >
            <div className="border-b border-slate-200 pb-5 mb-8">
              <h3 className="text-2xl font-extrabold text-salento-navy">
                {t(lang, 'learner_form_title')}
              </h3>
              <p className="text-sm text-slate-500 mt-1">{t(lang, 'learner_form_sub')}</p>
            </div>

            <form onSubmit={handleLearnerSubmit} className="space-y-6">
              <div className="bg-amber-50 border-2 border-dashed border-amber-300 rounded-2xl p-4 space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-900">
                  Target Vocational Sector *
                </label>
                <select
                  required={!selectedCompany}
                  value={targetSector}
                  onChange={(e) => setTargetSector(e.target.value)}
                  className="w-full bg-white border border-amber-300 rounded-xl px-4 py-3 text-sm font-bold text-salento-navy outline-none focus:ring-2 focus:ring-salento-blue"
                >
                  <option value="">-- Select target vocational sector --</option>
                  <option value="IT, Microcomputer Systems & Networks">IT, Microcomputer Systems &amp; Networks</option>
                  <option value="Administrative Management & Accounting">Administrative Management &amp; Accounting</option>
                  <option value="Healthcare & Assistance to People in Need of Care">Healthcare &amp; Assistance to People in Need of Care</option>
                  <option value="Tourism, Hospitality & Gastronomy">Tourism, Hospitality &amp; Gastronomy</option>
                  <option value="Electromechanical Maintenance & Engineering">Electromechanical Maintenance &amp; Engineering</option>
                  <option value="Carpentry, Furniture & Crafts">Carpentry, Furniture &amp; Crafts</option>
                  <option value="Hairdressing, Beauty & Wellness">Hairdressing, Beauty &amp; Wellness</option>
                  <option value="Agri-Food & Sustainability">Agri-Food &amp; Sustainability</option>
                  <option value="Other / Mixed VET Group">Other / Mixed VET Group</option>
                </select>
                {selectedCompany && (
                  <p className="text-xs font-semibold text-salento-blue">
                    Preferred Host Enterprise: {selectedCompany.name} ({selectedCompany.location})
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Sending Institution
                  </label>
                  <input
                    type="text"
                    required
                    value={learnerForm.sendingSchool}
                    onChange={(e) =>
                      setLearnerForm({ ...learnerForm, sendingSchool: e.target.value })
                    }
                    placeholder="e.g. IES Ramón y Cajal"
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Country
                  </label>
                  <input
                    type="text"
                    required
                    value={learnerForm.country}
                    onChange={(e) => setLearnerForm({ ...learnerForm, country: e.target.value })}
                    placeholder="e.g. Spain, Germany, Poland"
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Coordinator / Tutor Name
                  </label>
                  <input
                    type="text"
                    required
                    value={learnerForm.tutorName}
                    onChange={(e) => setLearnerForm({ ...learnerForm, tutorName: e.target.value })}
                    placeholder="Full Name"
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={learnerForm.tutorEmail}
                    onChange={(e) =>
                      setLearnerForm({ ...learnerForm, tutorEmail: e.target.value })
                    }
                    placeholder="coordinator@school.eu"
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Mobility Start Date
                  </label>
                  <input
                    type="date"
                    required
                    value={learnerForm.startDate}
                    onChange={(e) => setLearnerForm({ ...learnerForm, startDate: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Mobility End Date
                  </label>
                  <input
                    type="date"
                    required
                    value={learnerForm.endDate}
                    onChange={(e) => setLearnerForm({ ...learnerForm, endDate: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Number of Learners
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={25}
                    required
                    value={learnerForm.traineeCount}
                    onChange={(e) =>
                      setLearnerForm({ ...learnerForm, traineeCount: Number(e.target.value) })
                    }
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Target OLS Level
                  </label>
                  <select
                    value={learnerForm.olsLevel}
                    onChange={(e) => setLearnerForm({ ...learnerForm, olsLevel: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm bg-white focus:ring-2 focus:ring-salento-blue outline-none"
                  >
                    <option value="A1 (Beginner)">A1 (Beginner)</option>
                    <option value="A2 (Elementary)">A2 (Elementary)</option>
                    <option value="B1 (Intermediate)">B1 (Intermediate)</option>
                    <option value="B2+ (Advanced)">B2+ (Advanced)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Accommodation Type
                  </label>
                  <select
                    value={learnerForm.accomType}
                    onChange={(e) => setLearnerForm({ ...learnerForm, accomType: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm bg-white focus:ring-2 focus:ring-salento-blue outline-none"
                  >
                    <option value="Independent Suites / Residence">Independent Suites / Residence</option>
                    <option value="Host Family / Homestay">Host Family / Homestay</option>
                    <option value="Hotel Partner (3/4 Star)">Hotel Partner (3/4 Star)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Specific Objectives & Learning Outcomes
                </label>
                <textarea
                  rows={3}
                  value={learnerForm.notes}
                  onChange={(e) => setLearnerForm({ ...learnerForm, notes: e.target.value })}
                  placeholder="Specify ECVET competencies, equipment needed, student dietary needs..."
                  className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={learnerSubmitting}
                className="w-full py-4 bg-salento-navy text-white text-base font-extrabold rounded-2xl hover:bg-salento-blue transition-all duration-300 shadow-md disabled:opacity-60 cursor-pointer"
              >
                {learnerSubmitting ? 'Submitting...' : t(lang, 'btn_submit_learner')}
              </button>
            </form>

            {learnerStatus && (
              <div
                className={`mt-6 p-4 rounded-2xl text-center text-sm font-bold border ${
                  learnerStatus.type === 'success'
                    ? 'bg-green-100 text-green-900 border-green-200'
                    : 'bg-red-100 text-red-900 border-red-200'
                }`}
              >
                {learnerStatus.text}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== TAB 2: STAFF MOBILITY ==================== */}
      {activeTab === 'staff' && (
        <div>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {(
              [
                { id: 'ALL', label: t(lang, 'staff_all') },
                { id: 'course', label: `🎓 ${t(lang, 'staff_courses')}` },
                { id: 'job_shadowing', label: `💼 ${t(lang, 'staff_shadow')}` },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setStaffFilter(btn.id)}
                className={`px-5 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  staffFilter === btn.id
                    ? 'bg-salento-navy text-white shadow-sm'
                    : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {filteredStaff.map((prog) => {
              const isCourse = prog.type === 'course';
              const isSelected = selectedProgram?.id === prog.id;
              return (
                <div
                  key={prog.id}
                  onClick={() => handleSelectProgram(prog)}
                  className={`bg-white rounded-3xl p-6 transition flex flex-col justify-between cursor-pointer group border-2 ${
                    isSelected
                      ? 'border-salento-blue ring-2 ring-salento-blue/20 shadow-lg'
                      : 'border-slate-200 hover:border-salento-blue hover:shadow-lg'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-3">
                      <span
                        className={`text-xs uppercase font-extrabold px-3 py-1 rounded-full ${
                          isCourse
                            ? 'bg-indigo-100 text-indigo-900'
                            : 'bg-emerald-100 text-emerald-900'
                        }`}
                      >
                        {isCourse ? '🎓 Structured Course' : '💼 Job Shadowing'}
                      </span>
                      <span className="text-xs font-bold text-slate-400">
                        ⏱ {prog.duration_days} Days • {prog.location}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-salento-navy group-hover:text-salento-blue transition-colors mb-2">
                      {prog.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">{prog.description}</p>
                    <div className="text-xs text-slate-500 space-y-1 mb-4">
                      <p>
                        <strong className="text-slate-700">Host:</strong> {prog.host_organization}
                      </p>
                      <p>
                        <strong className="text-slate-700">Audience:</strong> {prog.target_audience}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-slate-100 pt-3 flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-semibold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-salento-gold" />
                      {(prog.topics || []).slice(0, 2).join(', ')}
                    </span>
                    {isSelected ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-extrabold">
                        <CheckCircle2 className="w-4 h-4" /> {t(lang, 'selected_badge')}
                      </span>
                    ) : (
                      <span className="font-bold text-salento-blue group-hover:translate-x-1 transition-transform">
                        {t(lang, 'apply_btn')} ➔
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Staff Booking Form */}
          <div
            ref={staffFormRef}
            className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-slate-200"
          >
            <div className="border-b border-slate-200 pb-5 mb-8">
              <h3 className="text-2xl font-extrabold text-salento-navy">
                {t(lang, 'staff_form_title')}
              </h3>
              <p className="text-sm text-slate-500 mt-1">{t(lang, 'staff_form_sub')}</p>
            </div>

            <form onSubmit={handleStaffSubmit} className="space-y-6">
              <div className="bg-sky-50 border-2 border-dashed border-sky-300 rounded-2xl p-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-sky-900 mb-1">
                  Selected Staff Program
                </label>
                <input
                  type="text"
                  readOnly
                  required
                  value={
                    selectedProgram
                      ? `${selectedProgram.title} (${selectedProgram.location})`
                      : ''
                  }
                  placeholder="👆 Click on any Course or Job Shadowing card above"
                  className="w-full bg-white border border-sky-300 rounded-xl px-4 py-3 text-sm font-bold text-salento-navy outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Sending School / Institution
                  </label>
                  <input
                    type="text"
                    required
                    value={staffForm.institution}
                    onChange={(e) => setStaffForm({ ...staffForm, institution: e.target.value })}
                    placeholder="e.g. Vocational College of Cologne"
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Country
                  </label>
                  <input
                    type="text"
                    required
                    value={staffForm.country}
                    onChange={(e) => setStaffForm({ ...staffForm, country: e.target.value })}
                    placeholder="e.g. Germany, France, Spain"
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Applicant / Coordinator Name
                  </label>
                  <input
                    type="text"
                    required
                    value={staffForm.applicantName}
                    onChange={(e) => setStaffForm({ ...staffForm, applicantName: e.target.value })}
                    placeholder="Full Name"
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Applicant Email
                  </label>
                  <input
                    type="email"
                    required
                    value={staffForm.applicantEmail}
                    onChange={(e) => setStaffForm({ ...staffForm, applicantEmail: e.target.value })}
                    placeholder="staff@college.eu"
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Number of Staff Participants
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    required
                    value={staffForm.count}
                    onChange={(e) => setStaffForm({ ...staffForm, count: Number(e.target.value) })}
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Preferred Timeframe / Dates
                  </label>
                  <input
                    type="text"
                    required
                    value={staffForm.dates}
                    onChange={(e) => setStaffForm({ ...staffForm, dates: e.target.value })}
                    placeholder="e.g. October 2026 or Spring 2027"
                    className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Professional Development Objectives
                </label>
                <textarea
                  rows={3}
                  value={staffForm.objectives}
                  onChange={(e) => setStaffForm({ ...staffForm, objectives: e.target.value })}
                  placeholder="Describe the topics you wish to deepen (e.g., dual apprenticeship models, digital inclusion, CLIL)..."
                  className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-salento-blue outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={staffSubmitting}
                className="w-full py-4 bg-salento-blue text-white text-base font-extrabold rounded-2xl hover:bg-salento-navy transition-all duration-300 shadow-md disabled:opacity-60 cursor-pointer"
              >
                {staffSubmitting ? 'Submitting...' : t(lang, 'btn_submit_staff')}
              </button>
            </form>

            {staffStatus && (
              <div
                className={`mt-6 p-4 rounded-2xl text-center text-sm font-bold border ${
                  staffStatus.type === 'success'
                    ? 'bg-green-100 text-green-900 border-green-200'
                    : 'bg-red-100 text-red-900 border-red-200'
                }`}
              >
                {staffStatus.text}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
