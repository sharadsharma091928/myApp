
Action: file_editor create /app/frontend/src/App.js --file-text "import React, { useState, useEffect } from 'react';
import './App.css';

// ── DEFAULT DATA ──────────────────────────────────────────────────────
const DEF = {
  org: 'GAUR MICRO FINANCE FEDERATION',
  cin: 'U65990RJ2016NPL055940',
  ybar: 'भारत सरकार द्वारा पंजीकात उपंक्रम',
  addr: 'D-52, Shree Ram Nagar, Near Tiwadi Wale Balaji, Kallawalla, Vatika Road, Sanganer, Jaipur – 302029, Rajasthan',
  email: 'help.gaurfin@gmail.com',
  web: 'www.gaurfin.com',
  lno: 'GMF26JAI09PL0305',
  agd: '08-Mar-2026',
  disd: '08-Mar-2026',
  amt: '25,000',
  amtw: 'Rupees Twenty Five Thousand Only',
  emi: '2,545',
  nemi: '12',
  roi: '26.00',
  ten: '12 Months',
  sd: '16-Mar-2026',
  ed: '16-Feb-2027',
  tot: '30,540',
  int: '3,656',
  fees: '1,884',
  purp: 'Personal Use as declared by Borrower',
  bn: 'Mr. Man Mohan',
  fn: 'Mr. Ramji Lal',
  dob: '17-Mar-1997',
  aad: '6558 4626 3023',
  pan: 'CWMPM7979N',
  mob: '9717935722',
  bem: 'manmohan8588@gmail.com',
  bad: 'Plot No. S3, S4, Darshan City 4th, Vatika Road, Kheri Gokulpura, Dadiya, Jaipur – 302022, Rajasthan',
  mem: '306',
  camode: 'nil',
  ca_name: 'Mrs. Sunita Devi', ca_rel: 'Spouse', ca_fn: 'Mr. Ram Prasad',
  ca_dob: '15-Jun-1999', ca_aad: '1234 5678 9012', ca_pan: 'ABCDE1234F',
  ca_mob: '9876543210', ca_em: 'coapplicant@gmail.com',
  ca_addr: 'Plot No. S3, S4, Darshan City 4th, Vatika Road, Jaipur – 302022, Rajasthan',
  ca_occ: 'Self Employed', ca_inc: '15,000',
  ga_name: 'Mr. Ramji Lal', ga_rel: 'Father', ga_fn: 'Mr. Lal Ji',
  ga_dob: '10-Jan-1970', ga_aad: '9876 5432 1098', ga_pan: 'XYZAB5678G',
  ga_mob: '9988776655', ga_em: 'guarantor@gmail.com',
  ga_addr: '123, Old City, Near Main Market, Jaipur – 302001, Rajasthan',
  ga_occ: 'Business', ga_inc: '25,000',
  bk: 'Bank of India', br: 'Sitapura Branch', ac: '667410110003900',
  ifc: 'BKID0006674', at: 'Savings Account', chq: '040882 / 302013016',
  nad: '16th of every month — First debit: 16-Mar-2026',
  sc: '040882', sb: 'Bank of India',
  sbr: 'Sitapura Branch, Jaipur (Rajasthan) — 302022',
  sac: '667410110003900', ca_amt: '30,540',
  ic: 'FIRST INDIA MICRO LIFE INSURANCE COMPANY',
  ip: '125', nom: 'Mrs. Sapna Devi (Spouse)',
  nomm: '9717935722', noma: '6558 4626 3023',
  ps: '08-Mar-2026', pe: '16-Feb-2027'
};

const TABS = [
  { en: 'Cover', hi: 'कवर पेज' },
  { en: 'Parties', hi: 'पक्षकार' },
  { en: 'Loan Particulars', hi: 'ऋण विवरण' },
  { en: 'Terms', hi: 'नियम' },
  { en: 'Penalty', hi: 'जुर्माना' },
  { en: 'EMI Schedule', hi: 'EMI अनुसूची' },
  { en: 'Security', hi: 'सुरक्षा चेक' },
  { en: 'Insurance', hi: 'बीमा' },
  { en: 'Signatures', hi: 'हस्ताक्षर' },
  { en: 'Preview & Print', hi: 'पूर्वावलोकन' }
];

function genEMI(lno, emiAmt, count, startDate) {
  const MN = { Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11 };
  const MR = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  let d = new Date();
  const p = (startDate || '').split('-');
  if (p.length === 3 && MN[p[1]] !== undefined) d = new Date(+p[2], MN[p[1]], +p[0]);
  const pfx = (lno || '').replace(/[^A-Z0-9]/gi, '').slice(-3);
  const n = parseInt(count) || 12;
  const rows = [];
  for (let i = 1; i <= n; i++) {
    rows.push({ sr: `${pfx}-${i}`, date: `${d.getDate()}-${MR[d.getMonth()]}-${d.getFullYear()}`, emi: emiAmt });
    d = new Date(d.getFullYear(), d.getMonth() + 1, d.getDate());
  }
  return rows;
}

// ── FORM FIELD ────────────────────────────────────────────────────────
function FF({ label, hint, value, onChange, type = 'text', multiline = false, span = 1, readOnly = false }) {
  const cls = span > 1 ? `fg s${span}` : 'fg';
  return (
    <div className={cls}>
      <label>{label}</label>
      {hint && <span className=\"fhint\">{hint}</span>}
      {multiline
        ? <textarea value={value} onChange={e => onChange(e.target.value)} readOnly={readOnly} />
        : <input type={type} value={value} onChange={e => onChange(e.target.value)} readOnly={readOnly} />
      }
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────
export default function App() {
  const [d, setD] = useState(DEF);
  const [tab, setTab] = useState(0);
  const [emiRows, setEmiRows] = useState([]);
  const [customRows, setCustomRows] = useState({});
  const [customTexts, setCustomTexts] = useState({});

  // shared temp state for add panels
  const [crLbl, setCrLbl] = useState('');
  const [crVal, setCrVal] = useState('');
  const [ctType, setCtType] = useState('nb');
  const [ctText, setCtText] = useState('');

  const u = (k, v) => setD(prev => ({ ...prev, [k]: v }));
  const showCA = d.camode === 'coapplicant' || d.camode === 'both';
  const showGA = d.camode === 'guarantor' || d.camode === 'both';

  useEffect(() => { setEmiRows(genEMI(d.lno, d.emi, d.nemi, d.sd)); }, [d.lno, d.emi, d.nemi, d.sd]);

  const goNext = () => setTab(t => Math.min(t + 1, TABS.length - 1));
  const goPrev = () => setTab(t => Math.max(t - 1, 0));

  const addRow = (tid) => {
    if (!crLbl && !crVal) return;
    setCustomRows(p => ({ ...p, [tid]: [...(p[tid] || []), { id: Date.now(), lbl: crLbl, val: crVal }] }));
    setCrLbl(''); setCrVal('');
  };
  const delRow = (tid, id) => setCustomRows(p => ({ ...p, [tid]: p[tid].filter(r => r.id !== id) }));

  const addText = (pgid) => {
    if (!ctText) return;
    setCustomTexts(p => ({ ...p, [pgid]: [...(p[pgid] || []), { id: Date.now(), type: ctType, text: ctText }] }));
    setCtText('');
  };
  const delText = (pgid, id) => setCustomTexts(p => ({ ...p, [pgid]: p[pgid].filter(t => t.id !== id) }));

  // ── DOCUMENT HELPERS ─────────────────────────────────────────────────
  const Ph = () => (
    <div className=\"ph\">
      <div className=\"ph-l\">
        <div className=\"ph-org\">{d.org} | CIN: {d.cin}</div>
        <div className=\"ph-cin\">{d.ybar}</div>
      </div>
      <div className=\"ph-r\"><strong>Loan A/c: {d.lno}</strong><br />Agreement Date: {d.agd}</div>
    </div>
  );

  const SigBlock = () => (
    <div className=\"sig-block\">
      <div className=\"sig-br\">
        <div style={{ fontWeight: 'bold', fontSize: '9.5px' }}>BORROWER</div>
        <div className=\"sig-ln\" />
        <div style={{ fontSize: '9px' }}><strong>{d.bn}</strong></div>
        <div style={{ fontSize: '8.5px' }}>Date: {d.agd}</div>
      </div>
      {showCA && (
        <div className=\"sig-ca\">
          <div style={{ fontWeight: 'bold', fontSize: '9.5px', color: '#1a5a1a' }}>CO-APPLICANT</div>
          <div className=\"sig-ln\" />
          <div style={{ fontSize: '9px' }}><strong>{d.ca_name}</strong></div>
          <div style={{ fontSize: '8.5px' }}>Date: {d.agd}</div>
        </div>
      )}
      {showGA && (
        <div className=\"sig-ga\">
          <div style={{ fontWeight: 'bold', fontSize: '9.5px', color: '#1a1a5a' }}>GUARANTOR</div>
          <div className=\"sig-ln\" />
          <div style={{ fontSize: '9px' }}><strong>{d.ga_name}</strong></div>
          <div style={{ fontSize: '8.5px' }}>Date: {d.agd}</div>
        </div>
      )}
      <div className=\"sig-br\" style={{ textAlign: 'right' }}>
        <div style={{ fontWeight: 'bold', fontSize: '9.5px' }}>FOR {d.org}</div>
        <div className=\"sig-ln\" style={{ marginLeft: 'auto' }} />
        <div style={{ fontSize: '8.5px' }}>Authorized Signatory</div>
        <div style={{ fontSize: '8.5px' }}>Date: {d.agd}</div>
      </div>
    </div>
  );

  const DocFooter = ({ page, total = 15 }) => (
    <div className=\"dfooter\">{d.org} | {d.email} | {d.web} | Page {page} of {total}</div>
  );

  const XRows = ({ tid }) => (customRows[tid] || []).map(r => (
    <tr key={r.id}>
      <td className=\"dl\">{r.lbl} <button className=\"btn-del\" onClick={() => delRow(tid, r.id)}>✕</button></td>
      <td className=\"dv\">{r.val}</td>
    </tr>
  ));

  const XTexts = ({ pgid }) => (customTexts[pgid] || []).map(t => (
    <div key={t.id} className={t.type}>
      <span dangerouslySetInnerHTML={{ __html: t.text }} />
      <button className=\"btn-del\" onClick={() => delText(pgid, t.id)}>✕</button>
    </div>
  ));

  // ── CUSTOM ADD PANELS ─────────────────────────────────────────────────
  const RowPanel = ({ tid, label }) => (
    <div className=\"custom-box\">
      <h4>+ {label || 'Custom Row Add Karein'}</h4>
      <div className=\"fg2\" style={{ marginBottom: '8px' }}>
        <div className=\"fg\">
          <label>Label (left column)</label>
          <input value={crLbl} onChange={e => setCrLbl(e.target.value)} placeholder=\"e.g. Special Condition\" />
        </div>
        <div className=\"fg\">
          <label>Value (right column)</label>
          <input value={crVal} onChange={e => setCrVal(e.target.value)} placeholder=\"e.g. As per norms\" />
        </div>
      </div>
      <button className=\"btn-add\" onClick={() => addRow(tid)} data-testid={`add-row-${tid}`}>+ Row Add Karein</button>
      {(customRows[tid] || []).map(r => (
        <div key={r.id} className=\"custom-row-item\">
          <span><strong>{r.lbl}</strong> — {r.val}</span>
          <button className=\"btn-del\" onClick={() => delRow(tid, r.id)}>✕</button>
        </div>
      ))}
    </div>
  );

  const TextPanel = ({ pgid, label }) => (
    <div className=\"custom-box\">
      <h4>+ {label || 'Custom Text Block Add Karein'}</h4>
      <div className=\"fg2\" style={{ marginBottom: '8px' }}>
        <div className=\"fg\">
          <label>Box Type</label>
          <select value={ctType} onChange={e => setCtType(e.target.value)}>
            <option value=\"nb\">Note Box (yellow border)</option>
            <option value=\"wb\">Warning Box (red border)</option>
            <option value=\"gb\">Info Box (green border)</option>
            <option value=\"dpara\">Plain Paragraph</option>
          </select>
        </div>
        <div className=\"fg\">
          <label>Text / टेक्स्ट</label>
          <textarea value={ctText} onChange={e => setCtText(e.target.value)} placeholder=\"Apna text yahan likhein...\" style={{ minHeight: '50px' }} />
        </div>
      </div>
      <button className=\"btn-add\" onClick={() => addText(pgid)} data-testid={`add-text-${pgid}`}>+ Text Add Karein</button>
      {(customTexts[pgid] || []).map(t => (
        <div key={t.id} className=\"custom-row-item\">
          <span dangerouslySetInnerHTML={{ __html: t.text.slice(0, 60) + (t.text.length > 60 ? '…' : '') }} />
          <button className=\"btn-del\" onClick={() => delText(pgid, t.id)}>✕</button>
        </div>
      ))}
    </div>
  );

  // ── PAGE 1: COVER ─────────────────────────────────────────────────────
  const Page1 = () => (
    <div className=\"doc-page\">
      <Ph />
      <div className=\"ybar\">{d.ybar} &nbsp;|&nbsp; {d.cin}</div>
      <div className=\"cov-org\">{d.org}</div>
      <div className=\"cov-sub\">Section 8 Company &nbsp;|&nbsp; Not-for-Profit MFI</div>
      <div className=\"cov-addr\">{d.addr}</div>
      <div className=\"cov-email\">Email: {d.email} &nbsp;|&nbsp; Website: {d.web}</div>
      <div className=\"title-bar\">LOAN AGREEMENT</div>
      <table className=\"st\">
        <tbody>
          <tr><td className=\"sl\">Loan Account Number</td><td className=\"sv\">{d.lno}</td></tr>
          <tr><td className=\"sl\">Agreement Date</td><td className=\"sv\">{d.agd}</td></tr>
          <tr><td className=\"sl\">Disbursement Date</td><td className=\"sv\">{d.disd}</td></tr>
          <tr><td className=\"sl\">Borrower Name</td><td className=\"sv\"><strong>{d.bn}</strong></td></tr>
          {showCA && <tr><td className=\"sl\">Co-Applicant Name</td><td className=\"sv\"><strong>{d.ca_name}</strong></td></tr>}
          {showGA && <tr><td className=\"sl\">Guarantor Name</td><td className=\"sv\"><strong>{d.ga_name}</strong></td></tr>}
          <tr><td className=\"sl\">Sanctioned Amount</td><td className=\"sv\"><strong>₹{d.amt} ({d.amtw})</strong></td></tr>
          <tr><td className=\"sl\">EMI Amount</td><td className=\"sv\">₹{d.emi} per month × {d.nemi} installments</td></tr>
          <tr><td className=\"sl\">Rate of Interest</td><td className=\"sv\">{d.roi}% per annum — Internal Rate of Return Standard</td></tr>
          <tr><td className=\"sl\">Loan Tenure</td><td className=\"sv\">{d.ten} | {d.sd} to {d.ed}</td></tr>
          <tr><td className=\"sl\">Total Repayable</td><td className=\"sv\"><strong>₹{d.tot}</strong></td></tr>
          <tr><td className=\"sl\">Repayment Mode</td><td className=\"sv\">✔ <strong>NACH – National Automated Clearing House (Auto Debit)</strong></td></tr>
          <XRows tid=\"t_sum\" />
        </tbody>
      </table>
      <div className=\"conf\">CONFIDENTIAL — FOR OFFICIAL USE ONLY</div>
      <XTexts pgid=\"pg1\" />
      <SigBlock />
      <DocFooter page={1} />
    </div>
  );

  // ── PAGE 2: PARTIES ───────────────────────────────────────────────────
  const Page2 = () => (
    <div className=\"doc-page\">
      <Ph />
      <div className=\"dsh\">SECTION 1 — PARTIES TO THIS AGREEMENT</div>
      <p className=\"dpara\">This Loan Agreement is executed on <strong>{d.agd}</strong> at Jaipur, Rajasthan, India, by and between the parties described below. Both parties agree to be legally bound by all terms herein.</p>
      <div className=\"dsub\">1.1 LENDER</div>
      <table className=\"dt\">
        <tbody>
          <tr><td className=\"dl\">Company Name</td><td className=\"dv\"><strong>{d.org}</strong></td></tr>
          <tr><td className=\"dl\">CIN</td><td className=\"dv\">{d.cin}</td></tr>
          <tr><td className=\"dl\">Type</td><td className=\"dv\">Section 8 Company | Not-for-Profit MFI</td></tr>
          <tr><td className=\"dl\">Hindi Status</td><td className=\"dv\">{d.ybar}</td></tr>
          <tr><td className=\"dl\">Registered Address</td><td className=\"dv\">{d.addr}</td></tr>
          <tr><td className=\"dl\">Email</td><td className=\"dv\">{d.email}</td></tr>
          <tr><td className=\"dl\">Website</td><td className=\"dv\">{d.web}</td></tr>
        </tbody>
      </table>
      <div className=\"dsub\">1.2 BORROWER</div>
      <table className=\"dt\">
        <tbody>
          <tr><td className=\"dl\">Full Name</td><td className=\"dv\"><strong>{d.bn}</strong></td></tr>
          <tr><td className=\"dl\">Father's Name</td><td className=\"dv\">{d.fn}</td></tr>
          <tr><td className=\"dl\">Date of Birth</td><td className=\"dv\">{d.dob}</td></tr>
          <tr><td className=\"dl\">Aadhaar Number</td><td className=\"dv\">{d.aad}</td></tr>
          <tr><td className=\"dl\">PAN Number</td><td className=\"dv\">{d.pan}</td></tr>
          <tr><td className=\"dl\">Mobile Number</td><td className=\"dv\">{d.mob}</td></tr>
          <tr><td className=\"dl\">Email</td><td className=\"dv\">{d.bem}</td></tr>
          <tr><td className=\"dl\">Permanent Address</td><td className=\"dv\">{d.bad}</td></tr>
          <tr><td className=\"dl\">Membership No.</td><td className=\"dv\">{d.mem} | Loan Account: {d.lno}</td></tr>
          <XRows tid=\"t_bor\" />
        </tbody>
      </table>
      {showCA && <>
        <div className=\"dsub dsub-ca\">1.3 CO-APPLICANT</div>
        <div className=\"dsh dsh-ca\">CO-APPLICANT DETAILS</div>
        <table className=\"dt dt-ca\">
          <tbody>
            <tr><td className=\"dl\">Full Name</td><td className=\"dv\"><strong>{d.ca_name}</strong></td></tr>
            <tr><td className=\"dl\">Relation with Borrower</td><td className=\"dv\">{d.ca_rel}</td></tr>
            <tr><td className=\"dl\">Father's Name</td><td className=\"dv\">{d.ca_fn}</td></tr>
            <tr><td className=\"dl\">Date of Birth</td><td className=\"dv\">{d.ca_dob}</td></tr>
            <tr><td className=\"dl\">Aadhaar Number</td><td className=\"dv\">{d.ca_aad}</td></tr>
            <tr><td className=\"dl\">PAN Number</td><td className=\"dv\">{d.ca_pan}</td></tr>
            <tr><td className=\"dl\">Mobile Number</td><td className=\"dv\">{d.ca_mob}</td></tr>
            <tr><td className=\"dl\">Email</td><td className=\"dv\">{d.ca_em}</td></tr>
            <tr><td className=\"dl\">Permanent Address</td><td className=\"dv\">{d.ca_addr}</td></tr>
            <tr><td className=\"dl\">Occupation</td><td className=\"dv\">{d.ca_occ}</td></tr>
            <tr><td className=\"dl\">Monthly Income</td><td className=\"dv\">₹{d.ca_inc}</td></tr>
            <XRows tid=\"t_ca\" />
          </tbody>
        </table>
      </>}
      {showGA && <>
        <div className=\"dsub dsub-ga\">{showCA ? '1.4' : '1.3'} GUARANTOR</div>
        <div className=\"dsh dsh-ga\">GUARANTOR DETAILS</div>
        <table className=\"dt dt-ga\">
          <tbody>
            <tr><td className=\"dl\">Full Name</td><td className=\"dv\"><strong>{d.ga_name}</strong></td></tr>
            <tr><td className=\"dl\">Relation with Borrower</td><td className=\"dv\">{d.ga_rel}</td></tr>
            <tr><td className=\"dl\">Father's Name</td><td className=\"dv\">{d.ga_fn}</td></tr>
            <tr><td className=\"dl\">Date of Birth</td><td className=\"dv\">{d.ga_dob}</td></tr>
            <tr><td className=\"dl\">Aadhaar Number</td><td className=\"dv\">{d.ga_aad}</td></tr>
            <tr><td className=\"dl\">PAN Number</td><td className=\"dv\">{d.ga_pan}</td></tr>
            <tr><td className=\"dl\">Mobile Number</td><td className=\"dv\">{d.ga_mob}</td></tr>
            <tr><td className=\"dl\">Email</td><td className=\"dv\">{d.ga_em}</td></tr>
            <tr><td className=\"dl\">Permanent Address</td><td className=\"dv\">{d.ga_addr}</td></tr>
            <tr><td className=\"dl\">Occupation</td><td className=\"dv\">{d.ga_occ}</td></tr>
            <tr><td className=\"dl\">Monthly Income</td><td className=\"dv\">₹{d.ga_inc}</td></tr>
            <XRows tid=\"t_ga\" />
          </tbody>
        </table>
      </>}
      {d.camode === 'nil' && (
        <><div className=\"dsub\">1.3 CO-APPLICANT / GUARANTOR</div>
        <div className=\"nb\"><strong>NIL</strong> — This loan has been sanctioned WITHOUT any Co-Applicant or Guarantor. Entire obligation rests solely with <strong>{d.bn}</strong>.</div></>
      )}
      <XTexts pgid=\"pg2\" />
      <SigBlock />
      <DocFooter page={2} />
    </div>
  );

  // ── PAGE 3: LOAN PARTICULARS ──────────────────────────────────────────
  const Page3 = () => (
    <div className=\"doc-page\">
      <Ph />
      <div className=\"dsh\">SECTION 2 — LOAN PARTICULARS & KEY FACT STATEMENT</div>
      <p className=\"dpara\">In accordance with the RBI Fair Practices Code and NBFC-MFI Directions, the following Key Fact Statement sets out complete and transparent loan terms for <strong>{d.bn}</strong> under Loan A/c <strong>{d.lno}</strong>.</p>
      <table className=\"dt\">
        <tbody>
          <tr><td className=\"dl\">Loan Account Number</td><td className=\"dv\">{d.lno}</td></tr>
          <tr><td className=\"dl\">Agreement Date</td><td className=\"dv\">{d.agd}</td></tr>
          <tr><td className=\"dl\">Disbursement Date</td><td className=\"dv\">{d.disd}</td></tr>
          <tr><td className=\"dl\">Sanctioned Loan Amount</td><td className=\"dv\"><strong>₹{d.amt} ({d.amtw})</strong></td></tr>
          <tr><td className=\"dl\">Disbursed Amount</td><td className=\"dv\">₹{d.amt}</td></tr>
          <tr><td className=\"dl\">Rate of Interest</td><td className=\"dv\">{d.roi}% per annum — Internal Rate of Return Standard</td></tr>
          <tr><td className=\"dl\">Loan Tenure</td><td className=\"dv\">{d.ten}</td></tr>
          <tr><td className=\"dl\">Repayment Start Date</td><td className=\"dv\">{d.sd}</td></tr>
          <tr><td className=\"dl\">Repayment End Date</td><td className=\"dv\">{d.ed}</td></tr>
          <tr><td className=\"dl\">EMI Amount</td><td className=\"dv\">₹{d.emi} per month</td></tr>
          <tr><td className=\"dl\">Total EMIs</td><td className=\"dv\">{d.nemi} Monthly Installments</td></tr>
          <tr><td className=\"dl\">Repayment Mode</td><td className=\"dv\">✔ <strong>NACH – National Automated Clearing House (Auto Debit)</strong></td></tr>
          <tr><td className=\"dl\">Loan Type</td><td className=\"dv\">Personal Loan — Individual</td></tr>
          <tr><td className=\"dl\">Principal Amount</td><td className=\"dv\">₹{d.amt}</td></tr>
          <tr><td className=\"dl\">Total Interest Payable</td><td className=\"dv\">₹{d.int}</td></tr>
          <tr><td className=\"dl\">Total Fees & Charges</td><td className=\"dv\">₹{d.fees}</td></tr>
          <tr><td className=\"dl\">Total Repayable Amount</td><td className=\"dv\"><strong>₹{d.tot}</strong></td></tr>
          <tr><td className=\"dl\">Security / Collateral</td><td className=\"dv\">Security Cheque | A/c: {d.sac} | Cheque No. {d.sc}</td></tr>
          {showCA && <tr><td className=\"dl\">Co-Applicant</td><td className=\"dv\">{d.ca_name} ({d.ca_rel})</td></tr>}
          {showGA && <tr><td className=\"dl\">Guarantor</td><td className=\"dv\">{d.ga_name} ({d.ga_rel})</td></tr>}
          <tr><td className=\"dl\">Loan Purpose</td><td className=\"dv\">{d.purp}</td></tr>
          <XRows tid=\"t_kfs\" />
        </tbody>
      </table>
      <div className=\"dsub\">2.1 Bank Account — NACH Auto-Debit Details</div>
      <table className=\"dt\">
        <tbody>
          <tr><td className=\"dl\">Account Holder Name</td><td className=\"dv\">{d.bn}</td></tr>
          <tr><td className=\"dl\">Bank Name</td><td className=\"dv\">{d.bk}</td></tr>
          <tr><td className=\"dl\">Branch</td><td className=\"dv\">{d.br}</td></tr>
          <tr><td className=\"dl\">Account Number</td><td className=\"dv\"><strong>{d.ac}</strong></td></tr>
          <tr><td className=\"dl\">IFSC Code</td><td className=\"dv\">{d.ifc}</td></tr>
          <tr><td className=\"dl\">Account Type</td><td className=\"dv\">{d.at}</td></tr>
          <tr><td className=\"dl\">Cheque No. / MICR</td><td className=\"dv\">{d.chq}</td></tr>
          <tr><td className=\"dl\">NACH Debit Date</td><td className=\"dv\">{d.nad}</td></tr>
          <XRows tid=\"t_bnk\" />
        </tbody>
      </table>
      <XTexts pgid=\"pg3\" />
      <SigBlock />
      <DocFooter page={3} />
    </div>
  );

  // ── PAGE 4: TERMS ─────────────────────────────────────────────────────
  const Page4 = () => (
    <div className=\"doc-page\">
      <Ph />
      <div className=\"dsh\">SECTION 3 — TERMS AND CONDITIONS OF THE LOAN</div>
      <div className=\"dsub\">3.1 Loan Amount & Disbursement</div>
      <p className=\"dpara\">{d.org} agrees to disburse ₹{d.amt} ({d.amtw}) to {d.bn} on {d.disd}. Disbursed to A/c No. {d.ac} after KYC verification, document collection, field verification, and approval by Loan Sanctioning Committee.</p>
      <div className=\"dsub\">3.2 Purpose of Loan</div>
      <p className=\"dpara\">The Borrower confirms ₹{d.amt} shall be used exclusively for: <strong>{d.purp}</strong>. Material misuse shall constitute an Event of Default and entire outstanding balance shall become immediately due.</p>
      <div className=\"dsub\">3.3 Rate of Interest</div>
      <p className=\"dpara\">Interest rate: <strong>{d.roi}%</strong> per annum (IRR Standard). Total interest over tenure: ₹{d.int}. Total Fees & Charges: ₹{d.fees}. In compliance with RBI NBFC-MFI Directions on pricing transparency.</p>
      <div className=\"dsub\">3.4 Loan Tenure & Repayment Schedule</div>
      <p className=\"dpara\">Repaid over <strong>{d.nemi} months</strong>, from {d.sd} to {d.ed}. Borrower agrees to repay in {d.nemi} equal monthly installments (EMIs) of ₹{d.emi} each, payable on 16th of every calendar month.</p>
      <div className=\"dsub\">3.5 Mode of Repayment — NACH Auto-Debit</div>
      <p className=\"dpara\">NACH auto-debit mandate registered with {d.bk}, A/c: {d.ac}, IFSC: {d.ifc}. Mandate automatically debits ₹{d.emi} on or around 16th of each month.</p>
      <div className=\"dsub\">3.6 Prepayment / Foreclosure</div>
      <p className=\"dpara\">Borrower may request prepayment/foreclosure after minimum 6 consecutive EMIs. Foreclosure charge: 5% on outstanding principal. NOC and Loan Closure Certificate issued within 7 working days of full payment.</p>
      <div className=\"dsub\">3.7 Security & Collateral Instruments</div>
      <p className=\"dpara\">Security cheque No. {d.sc} on {d.sb} (A/c: {d.sac}, IFSC: {d.ifc}) held as collateral. Shall be presented ONLY in event of default under Section 138 NI Act, 1881. Joint liability applies to all parties.</p>
      <div className=\"dsh dsh-ins\">INSURANCE COVERAGE — {d.ic}</div>
      <table className=\"it\">
        <tbody>
          <tr><th>Insurance Partner</th><th>{d.ic}</th></tr>
          <tr><td>Insurance Premium</td><td>₹{d.ip} per month (included in monthly fees)</td></tr>
          <tr><td>Policy Type</td><td>Micro Life Insurance — Group Credit Life Cover</td></tr>
          <tr><td>Coverage Period</td><td>{d.ten} (entire loan tenure)</td></tr>
          <tr><td>Nominee</td><td>{d.nom} — Mobile: {d.nomm}</td></tr>
          <tr><td>Benefit on Death</td><td>100% outstanding loan WAIVED + All paid EMIs REFUNDED to Nominee</td></tr>
          <XRows tid=\"t_ins\" />
        </tbody>
      </table>
      <div className=\"gb\"><strong>Important:</strong> In death of {d.bn} during loan tenure:<br />(a) <strong>LOAN WAIVER:</strong> Entire outstanding principal WAIVED OFF.<br />(b) <strong>EMI REFUND:</strong> All EMIs refunded to {d.nom} within 30 working days of claim.</div>
      <XTexts pgid=\"pg4\" />
      <SigBlock />
      <DocFooter page={6} />
    </div>
  );

  // ── PAGE 5: PENALTY ───────────────────────────────────────────────────
  const Page5 = () => (
    <div className=\"doc-page\">
      <Ph />
      <div className=\"dsh\">SECTION 4 — LATE PAYMENT PENALTY & DEFAULT PROVISIONS</div>
      <div className=\"dsub\">4.1 Late Payment Charges</div>
      <p className=\"dpara\">If any EMI is not credited on or before due date, a late payment penalty of <strong>2% per month</strong> on overdue EMI from the day following the due date.</p>
      <div className=\"dsub\">4.2 EMI Bounce Charges</div>
      <p className=\"dpara\">If NACH debit is dishonored — a fixed EMI Bounce Charge of <strong>₹1,190</strong> per instance. Non-waivable.</p>
      <div className=\"nb\">⚠ <strong>4.3 Daily Penalty Post-Bounce:</strong> If bounced EMI remains unpaid — <strong>1% per day</strong> on overdue EMI until fully cleared.</div>
      <div className=\"wb\">⛔ <strong>4.4 Repeated Default (3+ Bounces):</strong> (i) Bounce charges ₹1,190×3=₹3,570; (ii) Daily Penalty escalated to <strong>3% per day</strong> from 4th default; (iii) Loan classified NPA — reported to CIBIL, CRIF, Equifax, Experian; (iv) Acceleration clause — entire outstanding immediately due.</div>
      <div className=\"dsub\">4.5 Legal Recovery Action — Step-by-Step</div>
      <div className=\"dstep\"><strong>STEP 1 — Demand Notice:</strong> Formal written demand via registered post, speed post, courier, WhatsApp. Final 7-day opportunity.</div>
      <div className=\"dstep\"><strong>STEP 2 — Cheque Presentment (Sec. 138 NI Act):</strong> Cheque No. {d.sc} presented. Criminal complaint in Magistrate Court, Jaipur.</div>
      <div className=\"dstep\"><strong>STEP 3 — Civil Recovery Suit:</strong> Civil suit for recovery of entire outstanding amount.</div>
      <div className=\"dstep\"><strong>STEP 4 — Credit Bureau Reporting:</strong> Default reported to all credit bureaus within 30 days.</div>
      <div className=\"dstep\"><strong>STEP 5 — Recovery Agent:</strong> Authorized agents engaged (RBI Code of Conduct).</div>
      <div className=\"dstep\"><strong>STEP 6 — Joint Liability:</strong> Recovery against {d.bn} and all parties — jointly and severally.</div>
      <div className=\"dsub\">4.6 Penalty Summary</div>
      <table className=\"pt\">
        <thead><tr><th>Penalty Type</th><th>Rate / Amount</th></tr></thead>
        <tbody>
          <tr><td>Late Payment Charges</td><td>2% per month on overdue EMI</td></tr>
          <tr><td>EMI Bounce Charge</td><td>₹1,190 per dishonored instance</td></tr>
          <tr><td>Daily Penalty (Post-Bounce)</td><td>1% per day on overdue EMI</td></tr>
          <tr><td>Repeated Default (3+ bounces)</td><td>3% per day from 4th default onwards</td></tr>
          <tr><td>Foreclosure Charge</td><td>5% on outstanding principal (after 6 EMIs paid)</td></tr>
          <XRows tid=\"t_pen\" />
        </tbody>
      </table>
      <div className=\"nb\">⚠ <strong>Reminder:</strong> Ensure {d.bk} A/c: {d.ac} has min. ₹{d.emi} before 16th of every month.</div>
      <XTexts pgid=\"pg5\" />
      <SigBlock />
      <DocFooter page={8} />
    </div>
  );

  // ── PAGE 6: EMI SCHEDULE ──────────────────────────────────────────────
  const Page6 = () => (
    <div className=\"doc-page\">
      <Ph />
      <div className=\"dsh\">SECTION 10 — EMI REPAYMENT SCHEDULE</div>
      <table className=\"dt\" style={{ marginBottom: '8px' }}>
        <tbody>
          <tr><td className=\"dl\">Borrower Name</td><td className=\"dv\">{d.bn}</td></tr>
          <tr><td className=\"dl\">Loan Account No.</td><td className=\"dv\">{d.lno}</td></tr>
          <tr><td className=\"dl\">Loan Amount</td><td className=\"dv\">₹{d.amt}</td></tr>
          <tr><td className=\"dl\">Rate of Interest</td><td className=\"dv\">{d.roi}% p.a. — IRR Standard</td></tr>
          <tr><td className=\"dl\">Tenure</td><td className=\"dv\">{d.ten} | {d.sd} to {d.ed}</td></tr>
          <tr><td className=\"dl\">Monthly EMI</td><td className=\"dv\">₹{d.emi} per month | Total: ₹{d.tot}</td></tr>
        </tbody>
      </table>
      <table className=\"sc\">
        <thead><tr><th>Sr. No.</th><th>Due Date</th><th>EMI Amount</th><th>Amt. Rcvd</th><th>Receipt Date</th><th>Sign</th></tr></thead>
        <tbody>{emiRows.map(r => <tr key={r.sr}><td>{r.sr}</td><td>{r.date}</td><td>₹{r.emi}</td><td></td><td></td><td></td></tr>)}</tbody>
      </table>
      <p className=\"dpara\" style={{ marginTop: '8px' }}>I, {d.bn}, hereby acknowledge and accept the above EMI repayment schedule. I undertake to ensure timely payment on each due date.</p>
      <div className=\"dsub\">EMI Payment Instructions</div>
      <table className=\"dt\">
        <tbody>
          <tr><td className=\"dl\">NACH Auto-Debit (Primary)</td><td className=\"dv\">Ensure A/c No. {d.ac} has min. ₹{d.emi} on 16th of each month</td></tr>
          <tr><td className=\"dl\">UPI / IMPS / NEFT</td><td className=\"dv\">Transfer to GAUR MFI — use Loan No. {d.lno} in remarks</td></tr>
          <tr><td className=\"dl\">Cash Payment</td><td className=\"dv\">Pay at GAUR MFI office, Sanganer, Jaipur — collect receipt</td></tr>
          <tr><td className=\"dl\">Bounce Charge (if debit fails)</td><td className=\"dv\">₹1,190 per bounce — avoid by maintaining sufficient balance</td></tr>
          <tr><td className=\"dl\">Late Payment Penalty</td><td className=\"dv\">2% per month on overdue EMI from due date</td></tr>
          <tr><td className=\"dl\">Total Amount Repayable</td><td className=\"dv\">₹{d.tot} across {d.nemi} monthly installments of ₹{d.emi} each</td></tr>
          <XRows tid=\"t_emi\" />
        </tbody>
      </table>
      <XTexts pgid=\"pg6\" />
      <SigBlock />
      <DocFooter page={11} />
    </div>
  );

  // ── PAGE 7: SECURITY CHEQUE ───────────────────────────────────────────
  const Page7 = () => (
    <div className=\"doc-page\">
      <Ph />
      <div className=\"dsh\">SECTION — SECURITY CHEQUE SUBMISSION</div>
      <div className=\"nb\"><strong>Important:</strong> Security cheque submitted as collateral against Loan A/c {d.lno}. This cheque shall ONLY be presented for encashment on payment default under Section 138 NI Act, 1881.</div>
      <table className=\"dt\">
        <tbody>
          <tr><td className=\"dl\">Cheque No.</td><td className=\"dv\">{d.sc}</td></tr>
          <tr><td className=\"dl\">Bank</td><td className=\"dv\">{d.sb}</td></tr>
          <tr><td className=\"dl\">Branch</td><td className=\"dv\">{d.sbr}</td></tr>
          <tr><td className=\"dl\">IFSC Code</td><td className=\"dv\">{d.ifc}</td></tr>
          <tr><td className=\"dl\">Account Number</td><td className=\"dv\">{d.sac}</td></tr>
          <tr><td className=\"dl\">Account Holder</td><td className=\"dv\">{d.bn}</td></tr>
          <tr><td className=\"dl\">Cheque Amount</td><td className=\"dv\">₹{d.ca_amt} (Total repayable — principal + interest + fees)</td></tr>
          <tr><td className=\"dl\">Purpose</td><td className=\"dv\">Security against Loan A/c {d.lno} — payable to {d.org}</td></tr>
          <tr><td className=\"dl\">Submitted On</td><td className=\"dv\">{d.agd}</td></tr>
          <tr><td className=\"dl\">Legal Provision</td><td className=\"dv\">Section 138, Negotiable Instruments Act, 1881</td></tr>
          <XRows tid=\"t_chq\" />
        </tbody>
      </table>
      <div className=\"dsub\">Photograph of Submitted Security Cheque</div>
      <div className=\"chqph\">[ Paste Cheque Photo Here ]</div>
      <p className=\"dpara\">I, {d.bn} (Aadhaar: {d.aad}), hereby confirm voluntary submission of above security cheque as collateral against Loan A/c {d.lno}. Upon full repayment, this cheque shall be returned.</p>
      <SigBlock />
      <DocFooter page={13} />
    </div>
  );

  // ── PAGE 8: INSURANCE DECLARATION ────────────────────────────────────
  const Page8 = () => (
    <div className=\"doc-page\">
      <Ph />
      <div className=\"dsh\">INSURANCE DECLARATION & NOMINEE ACCEPTANCE</div>
      <div className=\"nb\">Insurance Policy: {d.ic} — Group Credit Life Cover | Loan A/c: {d.lno}</div>
      <table className=\"it\">
        <tbody>
          <tr><td>Insured Person</td><td>{d.bn} ({d.mob})</td></tr>
          <tr><td>Aadhaar / PAN</td><td>{d.aad} | {d.pan}</td></tr>
          <tr><td>Policy Type</td><td>Group Micro Credit Life Insurance</td></tr>
          <tr><td>Insurer</td><td>{d.ic}</td></tr>
          <tr><td>Loan Amount Insured</td><td>₹{d.amt} ({d.amtw})</td></tr>
          <tr><td>Policy Valid From</td><td>{d.ps}</td></tr>
          <tr><td>Policy Valid Till</td><td>{d.pe}</td></tr>
          <tr><td>Nominee Name</td><td>{d.nom}</td></tr>
          <tr><td>Nominee Mobile</td><td>{d.nomm}</td></tr>
          <tr><td>Nominee Aadhaar</td><td>{d.noma}</td></tr>
        </tbody>
      </table>
      <div className=\"dsub\">Insurance Benefit on Death of Borrower</div>
      <div className=\"gb\">(a) <strong>LOAN WAIVER:</strong> In the unfortunate event of death of {d.bn} during {d.ps} to {d.pe}, entire outstanding principal shall be FULLY WAIVED OFF by {d.ic}. Nominee and family shall NOT repay remaining EMIs.<br /><br />(b) <strong>EMI REFUND:</strong> All EMIs paid shall be fully refunded to nominee — {d.nom}. Refund processed within 30 working days of claim submission.</div>
      <div className=\"sig-block\">
        <div className=\"sig-br\">
          <div style={{ fontWeight: 'bold', fontSize: '9.5px' }}>PRIMARY BORROWER / INSURED</div>
          <div style={{ fontSize: '9px' }}>{d.bn}</div>
          <div style={{ fontSize: '8.5px' }}>Aadhaar: {d.aad} | PAN: {d.pan}</div>
          <div className=\"sig-ln\" />
          <div style={{ fontSize: '8.5px' }}>Signature / Thumb — Date: {d.agd}</div>
          <div style={{ border: '1px dashed #bbb', height: '30px', marginTop: '4px', lineHeight: '30px', fontSize: '8px', color: '#bbb', textAlign: 'center' }}>LIVE PHOTO / STAMP</div>
        </div>
        {showCA && (
          <div className=\"sig-ca\">
            <div style={{ fontWeight: 'bold', fontSize: '9.5px', color: '#1a5a1a' }}>CO-APPLICANT</div>
            <div style={{ fontSize: '9px' }}>{d.ca_name}</div>
            <div style={{ fontSize: '8.5px' }}>Aadhaar: {d.ca_aad}</div>
            <div className=\"sig-ln\" />
            <div style={{ fontSize: '8.5px' }}>Signature — Date: {d.agd}</div>
            <div style={{ border: '1px dashed #2d5a2d', height: '30px', marginTop: '4px', lineHeight: '30px', fontSize: '8px', color: '#2d5a2d', textAlign: 'center' }}>LIVE PHOTO / STAMP</div>
          </div>
        )}
        {showGA && (
          <div className=\"sig-ga\">
            <div style={{ fontWeight: 'bold', fontSize: '9.5px', color: '#1a1a5a' }}>GUARANTOR</div>
            <div style={{ fontSize: '9px' }}>{d.ga_name}</div>
            <div style={{ fontSize: '8.5px' }}>Aadhaar: {d.ga_aad}</div>
            <div className=\"sig-ln\" />
            <div style={{ fontSize: '8.5px' }}>Signature — Date: {d.agd}</div>
            <div style={{ border: '1px dashed #2d2d5a', height: '30px', marginTop: '4px', lineHeight: '30px', fontSize: '8px', color: '#2d2d5a', textAlign: 'center' }}>LIVE PHOTO / STAMP</div>
          </div>
        )}
        <div className=\"sig-br\">
          <div style={{ fontWeight: 'bold', fontSize: '9.5px' }}>NOMINEE / INSURANCE BENEFICIARY</div>
          <div style={{ fontSize: '9px' }}>{d.nom}</div>
          <div style={{ fontSize: '8.5px' }}>Aadhaar: {d.noma}</div>
          <div className=\"sig-ln\" />
          <div style={{ fontSize: '8.5px' }}>Signature — Date: {d.agd}</div>
          <div style={{ border: '1px dashed #bbb', height: '30px', marginTop: '4px', lineHeight: '30px', fontSize: '8px', color: '#bbb', textAlign: 'center' }}>LIVE PHOTO / STAMP</div>
        </div>
      </div>
      <p className=\"dpara\" style={{ marginTop: '8px', fontSize: '9px', textAlign: 'center' }}>I/We declare the above information is true and correct. In case of claim, contact {d.org} at {d.email}.</p>
      <DocFooter page={14} />
    </div>
  );

  // ── PAGE 9: FINAL SIGNATURES ──────────────────────────────────────────
  const Page9 = () => (
    <div className=\"doc-page\">
      <Ph />
      <div className=\"dsh\">SIGNATURES & EXECUTION — PAGE 15 OF 15</div>
      <table className=\"st4\">
        <tbody>
          <tr><td className=\"sl\">Loan Account No.</td><td className=\"sv\">{d.lno}</td><td className=\"sl\">Agreement Date</td><td className=\"sv\">{d.agd}</td></tr>
          <tr><td className=\"sl\">Borrower Name</td><td className=\"sv\">{d.bn}</td><td className=\"sl\">Loan Amount</td><td className=\"sv\">₹{d.amt}</td></tr>
          <tr><td className=\"sl\">EMI Amount</td><td className=\"sv\">₹{d.emi} × {d.nemi} months</td><td className=\"sl\">Total Repayable</td><td className=\"sv\">₹{d.tot}</td></tr>
          {showCA && <tr><td className=\"sl\">Co-Applicant</td><td className=\"sv\">{d.ca_name} ({d.ca_rel})</td><td className=\"sl\">Co-App. Aadhaar</td><td className=\"sv\">{d.ca_aad}</td></tr>}
          {showGA && <tr><td className=\"sl\">Guarantor</td><td className=\"sv\">{d.ga_name} ({d.ga_rel})</td><td className=\"sl\">Guarantor Aadhaar</td><td className=\"sv\">{d.ga_aad}</td></tr>}
        </tbody>
      </table>
      <p className=\"dpara\" style={{ margin: '10px 0' }}>This Loan Agreement has been read, understood, and duly executed by all parties on {d.agd} at Jaipur, Rajasthan, India. Execution is voluntary, fully informed, and legally binding.</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', margin: '12px 0' }}>
        <div style={{ flex: 1, minWidth: '180px', border: '1px solid #ccc', padding: '12px', textAlign: 'center' }}>
          <div style={{ fontWeight: 'bold', fontSize: '9.5px' }}>FOR LENDER</div>
          <div style={{ fontWeight: 'bold', fontSize: '9px' }}>{d.org}</div>
          <div style={{ fontSize: '8.5px' }}>CIN: {d.cin}</div>
          <div style={{ borderTop: '1px solid #333', margin: '28px auto 3px', width: '70%' }}></div>
          <div style={{ fontSize: '8.5px' }}>Authorized Signatory: ___________________</div>
          <div style={{ fontSize: '8.5px' }}>Date: {d.agd} &nbsp; Place: Jaipur</div>
          <div style={{ border: '1px dashed #bbb', height: '36px', marginTop: '8px', lineHeight: '36px', fontSize: '8px', color: '#bbb', textAlign: 'center' }}>OFFICIAL SEAL / STAMP</div>
        </div>
        <div style={{ flex: 1, minWidth: '180px', border: '1px solid #ccc', padding: '12px', textAlign: 'center' }}>
          <div style={{ fontWeight: 'bold', fontSize: '9.5px' }}>BORROWER</div>
          <div style={{ fontWeight: 'bold', fontSize: '9px' }}>{d.bn}</div>
          <div style={{ fontSize: '8.5px' }}>Aadhaar: {d.aad} | PAN: {d.pan}</div>
          <div style={{ borderTop: '1px solid #333', margin: '28px auto 3px', width: '70%' }}></div>
          <div style={{ fontSize: '8.5px' }}>Signature / Thumb Impression</div>
          <div style={{ fontSize: '8.5px' }}>Mobile: {d.mob} | Date: {d.agd}</div>
          <div style={{ border: '1px dashed #bbb', height: '36px', marginTop: '8px', lineHeight: '36px', fontSize: '8px', color: '#bbb', textAlign: 'center' }}>LIVE PHOTO / STAMP</div>
        </div>
        {showCA && (
          <div style={{ flex: 1, minWidth: '180px', border: '2px solid #2d8a2d', background: '#f5fff5', padding: '12px', textAlign: 'center' }}>
            <div style={{ fontWeight: 'bold', fontSize: '9.5px', color: '#1a5a1a' }}>CO-APPLICANT</div>
            <div style={{ fontSize: '9px' }}><strong>{d.ca_name}</strong></div>
            <div style={{ fontSize: '8.5px' }}>Aadhaar: {d.ca_aad} | PAN: {d.ca_pan}</div>
            <div style={{ fontSize: '8.5px' }}>Relation: {d.ca_rel}</div>
            <div style={{ borderTop: '1px solid #2d8a2d', margin: '24px auto 3px', width: '70%' }}></div>
            <div style={{ fontSize: '8.5px' }}>Signature | Mobile: {d.ca_mob} | Date: {d.agd}</div>
            <div style={{ border: '1px dashed #2d8a2d', height: '36px', marginTop: '8px', lineHeight: '36px', fontSize: '8px', color: '#2d8a2d', textAlign: 'center' }}>LIVE PHOTO / STAMP</div>
          </div>
        )}
        {showGA && (
          <div style={{ flex: 1, minWidth: '180px', border: '2px solid #2d2d8a', background: '#f5f5ff', padding: '12px', textAlign: 'center' }}>
            <div style={{ fontWeight: 'bold', fontSize: '9.5px', color: '#1a1a5a' }}>GUARANTOR</div>
            <div style={{ fontSize: '9px' }}><strong>{d.ga_name}</strong></div>
            <div style={{ fontSize: '8.5px' }}>Aadhaar: {d.ga_aad} | PAN: {d.ga_pan}</div>
            <div style={{ fontSize: '8.5px' }}>Relation: {d.ga_rel}</div>
            <div style={{ borderTop: '1px solid #2d2d8a', margin: '24px auto 3px', width: '70%' }}></div>
            <div style={{ fontSize: '8.5px' }}>Signature | Mobile: {d.ga_mob} | Date: {d.agd}</div>
            <div style={{ border: '1px dashed #2d2d8a', height: '36px', marginTop: '8px', lineHeight: '36px', fontSize: '8px', color: '#2d2d8a', textAlign: 'center' }}>LIVE PHOTO / STAMP</div>
          </div>
        )}
      </div>
      {d.camode === 'nil' && <div className=\"nb\"><strong>NOTE:</strong> No Co-Applicant/Guarantor. Entire liability rests with {d.bn}.<br />Insurance Nominee: {d.nom} — Aadhaar: {d.noma} | Mobile: {d.nomm}</div>}
      {d.camode === 'coapplicant' && <div className=\"gb\"><strong>NOTE:</strong> Co-Applicant: <strong>{d.ca_name}</strong> ({d.ca_rel}) — jointly liable.<br />Insurance Nominee: {d.nom}</div>}
      {d.camode === 'guarantor' && <div className=\"gb\"><strong>NOTE:</strong> Guarantor: <strong>{d.ga_name}</strong> ({d.ga_rel}) — jointly liable.<br />Insurance Nominee: {d.nom}</div>}
      {d.camode === 'both' && <div className=\"gb\"><strong>NOTE:</strong> Co-Applicant: <strong>{d.ca_name}</strong> ({d.ca_rel}) & Guarantor: <strong>{d.ga_name}</strong> ({d.ga_rel}) — jointly liable.<br />Insurance Nominee: {d.nom}</div>}
      <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
        <div style={{ flex: 1, border: '1px solid #ccc', padding: '10px' }}>
          <div style={{ fontSize: '9.5px', fontWeight: 'bold' }}>Witness 1</div>
          <div style={{ borderTop: '1px solid #333', margin: '20px 0 3px', width: '70%' }}></div>
          <div style={{ fontSize: '8.5px' }}>Signature: _________________________</div>
          <div style={{ fontSize: '8.5px' }}>Name: ____________________________</div>
          <div style={{ fontSize: '8.5px' }}>Aadhaar No.: _____________________</div>
        </div>
        <div style={{ flex: 1, border: '1px solid #ccc', padding: '10px' }}>
          <div style={{ fontSize: '9.5px', fontWeight: 'bold' }}>Witness 2</div>
          <div style={{ borderTop: '1px solid #333', margin: '20px 0 3px', width: '70%' }}></div>
          <div style={{ fontSize: '8.5px' }}>Signature: _________________________</div>
          <div style={{ fontSize: '8.5px' }}>Name: ____________________________</div>
          <div style={{ fontSize: '8.5px' }}>Aadhaar No.: _____________________</div>
        </div>
      </div>
      <DocFooter page={15} />
    </div>
  );

  // ═══════════════════════════════════════════════════
  // TAB CONTENT
  // ═══════════════════════════════════════════════════

  // TAB 0 — COVER
  const Tab0 = (
    <div className=\"form-area\" data-testid=\"tab-cover\">
      <div className=\"fcard\">
        <div className=\"fcard-head\"><div className=\"fcard-ic\">🏛</div><div><div className=\"fcard-title\">Lender Information / ऋणदाता जानकारी</div><div className=\"fcard-sub\">Agreement cover page par dikhne wali jankari</div></div></div>
        <div className=\"fg2\">
          <FF label=\"Organization Name / संस्था का नाम\" value={d.org} onChange={v => u('org', v)} span={2} />
          <FF label=\"CIN Number\" hint=\"Company Identification Number\" value={d.cin} onChange={v => u('cin', v)} />
          <FF label=\"Hindi Status / Yellow Bar Text\" value={d.ybar} onChange={v => u('ybar', v)} />
          <FF label=\"Address / पता\" value={d.addr} onChange={v => u('addr', v)} multiline span={2} />
          <FF label=\"Email / ईमेल\" value={d.email} onChange={v => u('email', v)} />
          <FF label=\"Website / वेबसाइट\" value={d.web} onChange={v => u('web', v)} />
        </div>
      </div>
      <div className=\"fcard\">
        <div className=\"fcard-head\"><div className=\"fcard-ic gd\">📋</div><div><div className=\"fcard-title\">Agreement Reference / समझौता संदर्भ</div><div className=\"fcard-sub\">Loan account number aur agreement date</div></div></div>
        <div className=\"fg2\">
          <FF label=\"Loan Account Number / ऋण खाता संख्या\" value={d.lno} onChange={v => u('lno', v)} />
          <FF label=\"Agreement Date / समझौता दिनांक\" hint=\"DD-Mon-YYYY\" value={d.agd} onChange={v => u('agd', v)} />
        </div>
      </div>
      <div className=\"fcard\">
        <div className=\"fcard-head\"><div className=\"fcard-ic gd\">➕</div><div><div className=\"fcard-title\">Custom Rows — Cover Summary Table</div><div className=\"fcard-sub\">Cover page ki summary table mein extra rows add karein</div></div></div>
        <RowPanel tid=\"t_sum\" label=\"Cover Summary Table mein row add karein\" />
        <TextPanel pgid=\"pg1\" label=\"Cover Page mein custom text add karein\" />
      </div>
      <div className=\"tab-nav-row\"><div /><button className=\"btn btn-accent\" onClick={goNext} data-testid=\"next-parties\">Next: Parties →</button></div>
    </div>
  );

  // TAB 1 — PARTIES
  const Tab1 = (
    <div className=\"form-area\" data-testid=\"tab-parties\">
      <div className=\"fcard\">
        <div className=\"fcard-head\"><div className=\"fcard-ic\">👤</div><div><div className=\"fcard-title\">Borrower Details / उधारकर्ता विवरण</div><div className=\"fcard-sub\">Primary borrower ki personal jankari</div></div></div>
        <div className=\"fg2\">
          <FF label=\"Full Name / पूरा नाम\" value={d.bn} onChange={v => u('bn', v)} />
          <FF label=\"Father's Name / पिता का नाम\" value={d.fn} onChange={v => u('fn', v)} />
          <FF label=\"Date of Birth / जन्म तिथि\" hint=\"DD-Mon-YYYY\" value={d.dob} onChange={v => u('dob', v)} />
          <FF label=\"Aadhaar Number / आधार संख्या\" value={d.aad} onChange={v => u('aad', v)} />
          <FF label=\"PAN Number\" value={d.pan} onChange={v => u('pan', v)} />
          <FF label=\"Mobile Number / मोबाइल\" value={d.mob} onChange={v => u('mob', v)} />
          <FF label=\"Email / ईमेल\" value={d.bem} onChange={v => u('bem', v)} />
          <FF label=\"Membership No. / सदस्यता संख्या\" value={d.mem} onChange={v => u('mem', v)} />
          <FF label=\"Permanent Address / स्थायी पता\" value={d.bad} onChange={v => u('bad', v)} multiline span={2} />
        </div>
        <RowPanel tid=\"t_bor\" label=\"Borrower Table mein extra row add karein\" />
      </div>
      <div className=\"fcard\">
        <div className=\"fcard-head\"><div className=\"fcard-ic\">👥</div><div><div className=\"fcard-title\">Co-Applicant / Guarantor / सह-आवेदक / गारंटर</div><div className=\"fcard-sub\">Is loan ke liye party type chunein</div></div></div>
        <div style={{ marginBottom: '12px' }}>
          <div style={{ fontSize: '11px', color: '#6b7280', marginBottom: '8px', fontWeight: '600' }}>Party Type / पक्षकार प्रकार:</div>
          <div className=\"mode-pills\">
            {[
              { v: 'nil', l: 'NIL — Koi Co-Applicant/Guarantor Nahi', cls: 'p-nil' },
              { v: 'coapplicant', l: '🟢 Co-Applicant Only', cls: 'p-ca' },
              { v: 'guarantor', l: '🔵 Guarantor Only', cls: 'p-ga' },
              { v: 'both', l: '🟣 Both / Dono', cls: 'p-both' },
            ].map(m => (
              <button key={m.v} data-testid={`mode-${m.v}`}
                className={`mode-pill ${m.cls}${d.camode === m.v ? ' on' : ''}`}
                onClick={() => u('camode', m.v)}>{m.l}</button>
            ))}
          </div>
        </div>
        {d.camode === 'nil' && <div className=\"box-note\"><strong>NIL</strong> — This loan has NO Co-Applicant or Guarantor. Entire liability rests with Primary Borrower: <strong>{d.bn}</strong></div>}
        {showCA && (
          <div className=\"fcard ca-fcard\" style={{ margin: '12px 0' }}>
            <div className=\"fcard-head\"><div className=\"fcard-ic gr\">🟢</div><div><div className=\"fcard-title\" style={{ color: '#1a5a1a' }}>Co-Applicant Details / सह-आवेदक विवरण</div></div></div>
            <div className=\"fg2\">
              <FF label=\"Full Name\" value={d.ca_name} onChange={v => u('ca_name', v)} />
              <FF label=\"Relation with Borrower / संबंध\" value={d.ca_rel} onChange={v => u('ca_rel', v)} />
              <FF label=\"Father's Name\" value={d.ca_fn} onChange={v => u('ca_fn', v)} />
              <FF label=\"Date of Birth\" hint=\"DD-Mon-YYYY\" value={d.ca_dob} onChange={v => u('ca_dob', v)} />
              <FF label=\"Aadhaar Number\" value={d.ca_aad} onChange={v => u('ca_aad', v)} />
              <FF label=\"PAN Number\" value={d.ca_pan} onChange={v => u('ca_pan', v)} />
              <FF label=\"Mobile Number\" value={d.ca_mob} onChange={v => u('ca_mob', v)} />
              <FF label=\"Email\" value={d.ca_em} onChange={v => u('ca_em', v)} />
              <FF label=\"Permanent Address\" value={d.ca_addr} onChange={v => u('ca_addr', v)} multiline span={2} />
              <FF label=\"Occupation / व्यवसाय\" value={d.ca_occ} onChange={v => u('ca_occ', v)} />
              <FF label=\"Monthly Income (₹) / मासिक आय\" value={d.ca_inc} onChange={v => u('ca_inc', v)} />
            </div>
            <RowPanel tid=\"t_ca\" label=\"Co-Applicant Table mein row add karein\" />
          </div>
        )}
        {showGA && (
          <div className=\"fcard ga-fcard\" style={{ margin: '12px 0 0' }}>
            <div className=\"fcard-head\"><div className=\"fcard-ic bl\">🔵</div><div><div className=\"fcard-title\" style={{ color: '#1a1a5a' }}>Guarantor Details / गारंटर विवरण</div></div></div>
            <div className=\"fg2\">
              <FF label=\"Full Name\" value={d.ga_name} onChange={v => u('ga_name', v)} />
              <FF label=\"Relation with Borrower / संबंध\" value={d.ga_rel} onChange={v => u('ga_rel', v)} />
              <FF label=\"Father's Name\" value={d.ga_fn} onChange={v => u('ga_fn', v)} />
              <FF label=\"Date of Birth\" hint=\"DD-Mon-YYYY\" value={d.ga_dob} onChange={v => u('ga_dob', v)} />
              <FF label=\"Aadhaar Number\" value={d.ga_aad} onChange={v => u('ga_aad', v)} />
              <FF label=\"PAN Number\" value={d.ga_pan} onChange={v => u('ga_pan', v)} />
              <FF label=\"Mobile Number\" value={d.ga_mob} onChange={v => u('ga_mob', v)} />
              <FF label=\"Email\" value={d.ga_em} onChange={v => u('ga_em', v)} />
              <FF label=\"Permanent Address\" value={d.ga_addr} onChange={v => u('ga_addr', v)} multiline span={2} />
              <FF label=\"Occupation / व्यवसाय\" value={d.ga_occ} onChange={v => u('ga_occ', v)} />
              <FF label=\"Monthly Income (₹) / मासिक आय\" value={d.ga_inc} onChange={v => u('ga_inc', v)} />
            </div>
            <RowPanel tid=\"t_ga\" label=\"Guarantor Table mein row add karein\" />
          </div>
        )}
      </div>
      <div className=\"tab-nav-row\">
        <button className=\"btn btn-outline btn-sm\" onClick={goPrev}>← Cover</button>
        <button className=\"btn btn-accent\" onClick={goNext} data-testid=\"next-loan\">Next: Loan Particulars →</button>
      </div>
    </div>
  );

  // TAB 2 — LOAN PARTICULARS
  const Tab2 = (
    <div className=\"form-area\" data-testid=\"tab-loan\">
      <div className=\"fcard\">
        <div className=\"fcard-head\"><div className=\"fcard-ic gd\">💰</div><div><div className=\"fcard-title\">Loan Details / ऋण विवरण (KFS)</div><div className=\"fcard-sub\">RBI Fair Practices Code ke anusar poori loan jankari</div></div></div>
        <div className=\"fg2\">
          <FF label=\"Disbursement Date / वितरण तिथि\" hint=\"DD-Mon-YYYY\" value={d.disd} onChange={v => u('disd', v)} />
          <FF label=\"Sanctioned Amount (₹) / स्वीकृत राशि\" value={d.amt} onChange={v => u('amt', v)} />
          <FF label=\"Amount in Words / राशि शब्दों में\" value={d.amtw} onChange={v => u('amtw', v)} span={2} />
          <FF label=\"EMI Amount (₹) / EMI राशि\" value={d.emi} onChange={v => u('emi', v)} />
          <FF label=\"Number of EMIs / EMI संख्या\" value={d.nemi} onChange={v => u('nemi', v)} type=\"number\" />
          <FF label=\"Rate of Interest (%) / ब्याज दर\" value={d.roi} onChange={v => u('roi', v)} />
          <FF label=\"Loan Tenure / ऋण अवधि\" hint=\"e.g. 12 Months\" value={d.ten} onChange={v => u('ten', v)} />
          <FF label=\"Repayment Start Date / प्रारंभ तिथि\" hint=\"DD-Mon-YYYY\" value={d.sd} onChange={v => u('sd', v)} />
          <FF label=\"Repayment End Date / समाप्ति तिथि\" hint=\"DD-Mon-YYYY\" value={d.ed} onChange={v => u('ed', v)} />
          <FF label=\"Total Repayable (₹) / कुल देय राशि\" value={d.tot} onChange={v => u('tot', v)} />
          <FF label=\"Total Interest (₹) / कुल ब्याज\" value={d.int} onChange={v => u('int', v)} />
          <FF label=\"Total Fees & Charges (₹) / कुल शुल्क\" value={d.fees} onChange={v => u('fees', v)} />
          <FF label=\"Loan Purpose / ऋण उद्देश्य\" value={d.purp} onChange={v => u('purp', v)} span={2} />
        </div>
        <RowPanel tid=\"t_kfs\" label=\"KFS Table mein extra row add karein\" />
      </div>
      <div className=\"fcard\">
        <div className=\"fcard-head\"><div className=\"fcard-ic\">🏦</div><div><div className=\"fcard-title\">Bank / NACH Details / बैंक विवरण</div><div className=\"fcard-sub\">Auto-debit mandate bank account ki jankari</div></div></div>
        <div className=\"fg2\">
          <FF label=\"Bank Name / बैंक का नाम\" value={d.bk} onChange={v => u('bk', v)} />
          <FF label=\"Branch / शाखा\" value={d.br} onChange={v => u('br', v)} />
          <FF label=\"Account Number / खाता संख्या\" value={d.ac} onChange={v => u('ac', v)} />
          <FF label=\"IFSC Code\" value={d.ifc} onChange={v => u('ifc', v)} />
          <FF label=\"Account Type / खाता प्रकार\" value={d.at} onChange={v => u('at', v)} />
          <FF label=\"Cheque No. / MICR\" value={d.chq} onChange={v => u('chq', v)} />
          <FF label=\"NACH Debit Date Info / NACH डेबिट जानकारी\" value={d.nad} onChange={v => u('nad', v)} span={2} />
        </div>
        <RowPanel tid=\"t_bnk\" label=\"Bank Table mein extra row add karein\" />
      </div>
      <div className=\"tab-nav-row\">
        <button className=\"btn btn-outline btn-sm\" onClick={goPrev}>← Parties</button>
        <button className=\"btn btn-accent\" onClick={goNext} data-testid=\"next-terms\">Next: Terms →</button>
      </div>
    </div>
  );

  // TAB 3 — TERMS
  const Tab3 = (
    <div className=\"form-area\" data-testid=\"tab-terms\">
      <div className=\"fcard\">
        <div className=\"fcard-head\"><div className=\"fcard-ic\">📜</div><div><div className=\"fcard-title\">Terms & Conditions / नियम व शर्तें</div><div className=\"fcard-sub\">Loan details se auto-generate hota hai</div></div></div>
        <div className=\"box-info\"><strong>Note:</strong> Terms page automatically loan details se generate hoti hai. Neeche preview dekhein.</div>
        <div className=\"content-preview\">
          <strong>3.1 Loan Amount:</strong> ₹{d.amt} ({d.amtw}) disbursed to {d.bn} on {d.disd} via A/c: {d.ac}.<br />
          <strong>3.2 Purpose:</strong> {d.purp}.<br />
          <strong>3.3 Rate of Interest:</strong> {d.roi}% p.a. (IRR) | Total interest: ₹{d.int} | Fees: ₹{d.fees}.<br />
          <strong>3.4 Tenure:</strong> {d.nemi} months | {d.sd} → {d.ed} | EMI: ₹{d.emi}/month.<br />
          <strong>3.5 NACH Auto-Debit:</strong> {d.bk}, A/c: {d.ac}, IFSC: {d.ifc}.<br />
          <strong>3.6 Prepayment:</strong> After 6 EMIs; 5% foreclosure charge.<br />
          <strong>3.7 Security:</strong> Cheque No. {d.sc} on {d.sb}, A/c: {d.sac}.<br />
          <strong>Insurance:</strong> {d.ic} | Premium: ₹{d.ip}/month | Nominee: {d.nom}.
        </div>
        <TextPanel pgid=\"pg4\" label=\"Terms Page mein custom text block add karein\" />
      </div>
      <div className=\"tab-nav-row\">
        <button className=\"btn btn-outline btn-sm\" onClick={goPrev}>← Loan Particulars</button>
        <button className=\"btn btn-accent\" onClick={goNext} data-testid=\"next-penalty\">Next: Penalty →</button>
      </div>
    </div>
  );

  // TAB 4 — PENALTY
  const Tab4 = (
    <div className=\"form-area\" data-testid=\"tab-penalty\">
      <div className=\"fcard\">
        <div className=\"fcard-head\"><div className=\"fcard-ic rd\">⚠️</div><div><div className=\"fcard-title\">Penalty & Default / जुर्माना और चूक</div><div className=\"fcard-sub\">Auto-generated penalty structure</div></div></div>
        <div className=\"content-preview\">
          <strong>4.1 Late Payment:</strong> 2% per month on overdue EMI.<br />
          <strong>4.2 EMI Bounce Charge:</strong> ₹1,190 per dishonored instance (non-waivable).<br />
          <strong>4.3 Daily Penalty (Post-Bounce):</strong> 1% per day on overdue EMI.<br />
          <strong>4.4 Repeated Default (3+ bounces):</strong> 3% per day; NPA classification; CIBIL reporting.<br />
          <strong>4.5 Legal Action:</strong> Demand Notice → Section 138 NI Act → Civil Recovery → Credit Bureau Reporting.<br />
          <strong>Reminder:</strong> {d.bk} A/c: {d.ac} mein min. ₹{d.emi} rakhein 16th se pehle.
        </div>
        <RowPanel tid=\"t_pen\" label=\"Penalty Table mein extra row add karein\" />
        <TextPanel pgid=\"pg5\" label=\"Penalty Page mein custom text block add karein\" />
      </div>
      <div className=\"tab-nav-row\">
        <button className=\"btn btn-outline btn-sm\" onClick={goPrev}>← Terms</button>
        <button className=\"btn btn-accent\" onClick={goNext} data-testid=\"next-emi\">Next: EMI Schedule →</button>
      </div>
    </div>
  );

  // TAB 5 — EMI SCHEDULE
  const Tab5 = (
    <div className=\"form-area\" data-testid=\"tab-emi\">
      <div className=\"fcard\">
        <div className=\"fcard-head\"><div className=\"fcard-ic gd\">📅</div><div><div className=\"fcard-title\">EMI Repayment Schedule / EMI अनुसूची</div><div className=\"fcard-sub\">Loan Particulars tab se auto-calculate hota hai</div></div></div>
        <div style={{ background: '#eef2f8', borderRadius: '8px', padding: '12px', fontSize: '12px', marginBottom: '14px', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <span><strong>Loan:</strong> ₹{d.amt}</span>
          <span><strong>EMI:</strong> ₹{d.emi} × {d.nemi}</span>
          <span><strong>ROI:</strong> {d.roi}%</span>
          <span><strong>Start:</strong> {d.sd}</span>
          <span><strong>End:</strong> {d.ed}</span>
          <span><strong>Total:</strong> ₹{d.tot}</span>
        </div>
        <div className=\"emi-wrap\">
          <table className=\"emi-tbl\">
            <thead><tr><th>Sr. No.</th><th>Due Date / देय तिथि</th><th>EMI (₹)</th></tr></thead>
            <tbody>{emiRows.map(r => <tr key={r.sr}><td>{r.sr}</td><td>{r.date}</td><td>₹{r.emi}</td></tr>)}</tbody>
          </table>
        </div>
        <RowPanel tid=\"t_emi\" label=\"EMI Instructions Table mein row add karein\" />
      </div>
      <div className=\"tab-nav-row\">
        <button className=\"btn btn-outline btn-sm\" onClick={goPrev}>← Penalty</button>
        <button className=\"btn btn-accent\" onClick={goNext} data-testid=\"next-security\">Next: Security Cheque →</button>
      </div>
    </div>
  );

  // TAB 6 — SECURITY CHEQUE
  const Tab6 = (
    <div className=\"form-area\" data-testid=\"tab-security\">
      <div className=\"fcard\">
        <div className=\"fcard-head\"><div className=\"fcard-ic br\">🛡</div><div><div className=\"fcard-title\">Security Cheque / सुरक्षा चेक</div><div className=\"fcard-sub\">Section 138 NI Act ke tahat collateral cheque</div></div></div>
        <div className=\"fg2\">
          <FF label=\"Cheque No. / चेक नंबर\" value={d.sc} onChange={v => u('sc', v)} />
          <FF label=\"Security Bank / बैंक\" value={d.sb} onChange={v => u('sb', v)} />
          <FF label=\"Security Branch / शाखा\" value={d.sbr} onChange={v => u('sbr', v)} span={2} />
          <FF label=\"Security A/c No. / खाता संख्या\" value={d.sac} onChange={v => u('sac', v)} />
          <FF label=\"Cheque Amount (₹) / चेक राशि\" value={d.ca_amt} onChange={v => u('ca_amt', v)} />
        </div>
        <div className=\"box-note\" style={{ marginTop: '10px' }}><strong>Important:</strong> Cheque No. {d.sc} shall ONLY be presented in event of payment default under Section 138 NI Act, 1881. Total repayable: ₹{d.ca_amt}.</div>
        <RowPanel tid=\"t_chq\" label=\"Security Cheque Table mein row add karein\" />
      </div>
      <div className=\"tab-nav-row\">
        <button className=\"btn btn-outline btn-sm\" onClick={goPrev}>← EMI Schedule</button>
        <button className=\"btn btn-accent\" onClick={goNext} data-testid=\"next-insurance\">Next: Insurance →</button>
      </div>
    </div>
  );

  // TAB 7 — INSURANCE
  const Tab7 = (
    <div className=\"form-area\" data-testid=\"tab-insurance\">
      <div className=\"fcard\">
        <div className=\"fcard-head\"><div className=\"fcard-ic gr\">🏥</div><div><div className=\"fcard-title\">Insurance Coverage / बीमा विवरण</div><div className=\"fcard-sub\">Group Credit Life Insurance aur nominee jankari</div></div></div>
        <div className=\"fg2\">
          <FF label=\"Insurance Company / बीमा कंपनी\" value={d.ic} onChange={v => u('ic', v)} span={2} />
          <FF label=\"Premium (₹/month) / प्रीमियम\" value={d.ip} onChange={v => u('ip', v)} />
          <FF label=\"Policy Valid From / पॉलिसी प्रारंभ\" value={d.ps} onChange={v => u('ps', v)} />
          <FF label=\"Policy Valid Till / पॉलिसी समाप्त\" value={d.pe} onChange={v => u('pe', v)} />
        </div>
        <RowPanel tid=\"t_ins\" label=\"Insurance Table mein row add karein\" />
      </div>
      <div className=\"fcard\">
        <div className=\"fcard-head\"><div className=\"fcard-ic\" style={{ background: '#7a1a5a' }}>👨‍👩‍👧</div><div><div className=\"fcard-title\">Nominee Details / नामांकित व्यक्ति</div><div className=\"fcard-sub\">Insurance ka labh paane wala व्यक्ति</div></div></div>
        <div className=\"fg2\">
          <FF label=\"Nominee Name / नामांकित नाम\" value={d.nom} onChange={v => u('nom', v)} />
          <FF label=\"Nominee Mobile / मोबाइल\" value={d.nomm} onChange={v => u('nomm', v)} />
          <FF label=\"Nominee Aadhaar / आधार\" value={d.noma} onChange={v => u('noma', v)} />
        </div>
        <div className=\"box-info\" style={{ marginTop: '10px' }}><strong>{d.bn} ki mrityu par:</strong> (a) LOAN WAIVER — Poora outstanding principal maaf. (b) EMI REFUND — Saare paid EMI {d.nom} ko 30 working days mein wapas.</div>
      </div>
      <div className=\"tab-nav-row\">
        <button className=\"btn btn-outline btn-sm\" onClick={goPrev}>← Security</button>
        <button className=\"btn btn-accent\" onClick={goNext} data-testid=\"next-signatures\">Next: Signatures →</button>
      </div>
    </div>
  );

  // TAB 8 — SIGNATURES (REVIEW)
  const Tab8 = (
    <div className=\"form-area\" data-testid=\"tab-signatures\">
      <div className=\"fcard\">
        <div className=\"fcard-head\"><div className=\"fcard-ic gr\">✅</div><div><div className=\"fcard-title\">Review & Signatures / समीक्षा और हस्ताक्षर</div><div className=\"fcard-sub\">Preview se pehle saara data verify karein</div></div></div>
        <div className=\"box-info\">Saara data enter ho gaya hai. Neeche summary review karein, phir <strong>Preview & Print</strong> tab mein jakar complete agreement dekhein aur print karein.</div>
        <table className=\"rev-tbl\" style={{ marginTop: '14px' }}>
          <tbody>
            <tr><td className=\"rv-l\">Organization</td><td className=\"rv-v\">{d.org}</td></tr>
            <tr><td className=\"rv-l\">CIN</td><td className=\"rv-v\">{d.cin}</td></tr>
            <tr><td className=\"rv-l\">Loan Account No.</td><td className=\"rv-v\"><strong>{d.lno}</strong></td></tr>
            <tr><td className=\"rv-l\">Agreement Date</td><td className=\"rv-v\">{d.agd}</td></tr>
            <tr><td className=\"rv-l\">Disbursement Date</td><td className=\"rv-v\">{d.disd}</td></tr>
            <tr><td className=\"rv-l\">Borrower Name</td><td className=\"rv-v\"><strong>{d.bn}</strong></td></tr>
            <tr><td className=\"rv-l\">Aadhaar / PAN</td><td className=\"rv-v\">{d.aad} | {d.pan}</td></tr>
            <tr><td className=\"rv-l\">Mobile / Email</td><td className=\"rv-v\">{d.mob} | {d.bem}</td></tr>
            <tr><td className=\"rv-l\">Permanent Address</td><td className=\"rv-v\">{d.bad}</td></tr>
            <tr><td className=\"rv-l\">Sanctioned Amount</td><td className=\"rv-v\"><strong>₹{d.amt}</strong> ({d.amtw})</td></tr>
            <tr><td className=\"rv-l\">EMI Schedule</td><td className=\"rv-v\">₹{d.emi} × {d.nemi} months | {d.sd} → {d.ed}</td></tr>
            <tr><td className=\"rv-l\">Total Repayable</td><td className=\"rv-v\"><strong>₹{d.tot}</strong> (Interest: ₹{d.int} | Fees: ₹{d.fees})</td></tr>
            <tr><td className=\"rv-l\">Rate of Interest</td><td className=\"rv-v\">{d.roi}% per annum (IRR)</td></tr>
            <tr><td className=\"rv-l\">Bank / Account</td><td className=\"rv-v\">{d.bk} | A/c: {d.ac} | IFSC: {d.ifc}</td></tr>
            <tr><td className=\"rv-l\">Co-Applicant / Guarantor</td><td className=\"rv-v\">
              {d.camode === 'nil' && 'NIL — None'}
              {d.camode === 'coapplicant' && `Co-Applicant: ${d.ca_name} (${d.ca_rel})`}
              {d.camode === 'guarantor' && `Guarantor: ${d.ga_name} (${d.ga_rel})`}
              {d.camode === 'both' && `Co-App: ${d.ca_name} | Guarantor: ${d.ga_name}`}
            </td></tr>
            <tr><td className=\"rv-l\">Security Cheque</td><td className=\"rv-v\">No. {d.sc} | {d.sb} | A/c: {d.sac} | Amt: ₹{d.ca_amt}</td></tr>
            <tr><td className=\"rv-l\">Insurance</td><td className=\"rv-v\">{d.ic} | ₹{d.ip}/month | Nominee: {d.nom}</td></tr>
          </tbody>
        </table>
      </div>
      <div className=\"tab-nav-row\">
        <button className=\"btn btn-outline btn-sm\" onClick={goPrev}>← Insurance</button>
        <button className=\"btn btn-green\" onClick={goNext} style={{ fontSize: '13px', padding: '11px 22px' }} data-testid=\"go-preview\">View Preview & Print →</button>
      </div>
    </div>
  );

  // TAB 9 — PREVIEW & PRINT
  const Tab9 = (
    <div className=\"preview-wrap\" data-testid=\"tab-preview\">
      <div className=\"preview-toolbar\">
        <button className=\"btn btn-accent\" style={{ fontSize: '13px', padding: '11px 20px' }} onClick={() => window.print()} data-testid=\"print-btn\">🖨️ Print / Save as PDF</button>
        <button className=\"btn btn-outline\" onClick={() => setTab(0)} data-testid=\"edit-btn\">← Edit Form</button>
        <button className=\"btn btn-outline\" onClick={() => setTab(8)} style={{ fontSize: '11px', padding: '7px 12px' }}>← Review</button>
        <span style={{ fontSize: '11px', color: '#333', fontWeight: '600' }}>Tip: Print ke liye Ctrl+P dabaein | 9 pages ka pura document</span>
      </div>
      <Page1 />
      <Page2 />
      <Page3 />
      <Page4 />
      <Page5 />
      <Page6 />
      <Page7 />
      <Page8 />
      <Page9 />
    </div>
  );

  const tabContent = [Tab0, Tab1, Tab2, Tab3, Tab4, Tab5, Tab6, Tab7, Tab8, Tab9];

  // ── RENDER ──────────────────────────────────────────────────────────
  return (
    <div>
      <header className=\"app-header\" data-testid=\"app-header\">
        <div className=\"hbrand\">
          <h1>{d.org}</h1>
          <span>Loan Agreement Editor | CIN: {d.cin}</span>
        </div>
        <div className=\"hright\">
          <strong>{d.lno}</strong>
          {d.agd}
        </div>
      </header>

      {tab !== 9 && (
        <nav className=\"tab-bar-wrap\" data-testid=\"tab-nav\">
          <div className=\"tab-bar\">
            {TABS.map((t, i) => (
              <div key={i} data-testid={`tab-${i}`}
                className={`t-item${tab === i ? ' active' : ''}${i === 9 ? ' t-preview' : ''}`}
                onClick={() => setTab(i)}>
                <span className=\"t-num\">{i + 1}</span>
                <span className=\"t-en\">{t.en}</span>
                <span className=\"t-hi\">{t.hi}</span>
              </div>
            ))}
          </div>
        </nav>
      )}

      {tabContent[tab]}
    </div>
  );
}
"
Observation: Overwrite successful: /app/frontend/src/App.js
