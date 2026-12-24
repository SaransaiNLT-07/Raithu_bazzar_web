import { useEffect, useState } from 'react';
import { Navigate, useSearchParams } from 'react-router';
import { FarmerSays, Loading } from '../components/ui.jsx';
import { api } from '../lib/api.js';
import { useApi } from '../lib/data.jsx';
import { useStore } from '../lib/store.jsx';
import Seo from '../seo/Seo.jsx';

export default function Login() {
  const { ready, user, signIn } = useStore();
  const [params] = useSearchParams();
  const { data: config } = useApi('/config/');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState(null); // the server's reply once a code has been requested
  const [code, setCode] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [wait, setWait] = useState(0);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (wait <= 0) return undefined;
    const t = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  // Only follow addresses inside this site.
  const wanted = params.get('next') ?? '';
  const next = /^\/[a-z]/i.test(wanted) ? wanted : '/orders';

  const attempt = async (work) => {
    setBusy(true);
    setError('');
    try { await work(); } catch (e) { setError(e.message); } finally { setBusy(false); }
  };
  const codeSent = (state) => {
    setOtp((old) => ({ ...state, dev_code: state.dev_code ?? old?.dev_code }));
    setWait(state.resend_in);
  };
  const requestCode = (e) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(mobile)) return setError('Enter your 10-digit mobile number.');
    if (!agreed) return setError('Please accept the Terms and Privacy Policy to continue.');
    return attempt(async () => codeSent(await api.post('/auth/otp/request/', { mobile, accept_terms: true })));
  };
  const verify = (e) => {
    e.preventDefault();
    return attempt(async () => signIn(await api.post('/auth/otp/verify/', { mobile, code })));
  };

  if (ready && user) return <Navigate to={next} replace />;
  return (
    <div className="wrap page narrow">
      <Seo title="Sign In | Raithu Bazar" path="/login" noindex />
      <h1>Sign in with your mobile number</h1>
      <FarmerSays pose="wave">Tell me your number, my friend, so I can keep your basket and orders safe.</FarmerSays>
      {!ready && <Loading label="One moment…" />}
      {ready && !otp && (
        <form className="form" onSubmit={requestCode} noValidate>
          <label>Mobile number
            <input value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))} inputMode="numeric" autoComplete="tel-national" />
          </label>
          <label className="check">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
            <span>I accept the <a href={config?.pages.terms} target="_blank" rel="noreferrer">Terms</a> and <a href={config?.pages.privacy} target="_blank" rel="noreferrer">Privacy Policy</a></span>
          </label>
          {error && <p className="warn" role="alert">{error}</p>}
          <button className="btn" disabled={busy}>Send code</button>
        </form>
      )}
      {ready && otp && (
        <form className="form" onSubmit={verify} noValidate>
          <label>6-digit code sent to {mobile}
            <input value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" autoFocus />
          </label>
          {otp.dev_code && <p className="note">Local test server: your code is {otp.dev_code}</p>}
          {error && <p className="warn" role="alert">{error}</p>}
          <div className="actions">
            <button className="btn" disabled={busy || code.length !== 6}>Sign in</button>
            <button type="button" className="link" disabled={busy || wait > 0} onClick={() => attempt(async () => codeSent(await api.post('/auth/otp/resend/', { mobile })))}>
              {wait > 0 ? `Send again in ${wait}s` : 'Send code again'}
            </button>
            <button type="button" className="link" onClick={() => { setOtp(null); setCode(''); setError(''); }}>Change number</button>
          </div>
        </form>
      )}
    </div>
  );
}
