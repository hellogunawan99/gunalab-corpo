import { useState } from 'react';
import { CheckCircle2, Send, AlertCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { cn } from '../../utils/cn';

type Status = 'idle' | 'submitting' | 'success' | 'error';

type FormState = {
  name: string;
  email: string;
  company: string;
  topic: 'konsultasi' | 'proyek' | 'press' | 'lainnya';
  message: string;
  hp: string; // honeypot
};

const initial: FormState = {
  name: '',
  email: '',
  company: '',
  topic: 'konsultasi',
  message: '',
  hp: '',
};

function validate(state: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (state.name.trim().length < 2) errors.name = 'Nama minimal 2 karakter.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) errors.email = 'Format email tidak valid.';
  if (state.company.length > 80) errors.company = 'Maksimal 80 karakter.';
  if (state.message.trim().length < 10) errors.message = 'Pesan minimal 10 karakter.';
  if (state.message.length > 2000) errors.message = 'Pesan maksimal 2000 karakter.';
  return errors;
}

export function ContactForm() {
  const [state, setState] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setState((s) => ({ ...s, [key]: value }));
    if (touched[key]) {
      setErrors(validate({ ...state, [key]: value }));
    }
  };

  const blur = (key: keyof FormState) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(state));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(state);
    setErrors(errs);
    setTouched({ name: true, email: true, company: true, topic: true, message: true });
    if (Object.keys(errs).length > 0) return;
    if (state.hp.length > 0) {
      // Honeypot terisi: bot terdeteksi. Diam-diam anggap sukses.
      setStatus('success');
      return;
    }

    setStatus('submitting');
    try {
      // Simulasi submit. Pada produksi, ganti dengan endpoint sebenarnya
      // (Web3Forms / Vercel Serverless / Resend).
      await new Promise((r) => setTimeout(r, 900));
      setStatus('success');
      setState(initial);
      setTouched({});
    } catch {
      setStatus('error');
    }
  };

  return (
    <Card className="p-6 sm:p-8">
      {status === 'success' ? (
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex size-12 items-center justify-center rounded-full border border-accent-lime/40 bg-accent-lime/10 text-accent-lime">
            <CheckCircle2 className="size-6" aria-hidden />
          </span>
          <h3 className="mt-5 font-display text-xl font-semibold text-mute-50">
            Pesan terkirim
          </h3>
          <p className="mt-2 max-w-sm text-sm text-mute-400">
            Tim kami akan menanggapi dalam 1–2 hari kerja. Untuk hal mendesak, hubungi kami lewat telepon di +62 361 9000 8800.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="mt-6 text-sm font-medium text-mute-200 hover:text-mute-50"
          >
            Kirim pesan lain
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-5">
          <header>
            <h3 className="font-display text-xl font-semibold text-mute-50">
              Kirim pesan
            </h3>
            <p className="mt-1 text-sm text-mute-400">
              Ceritakan kebutuhan Anda—semakin spesifik semakin baik.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Nama" error={touched.name ? errors.name : undefined}>
              <input
                type="text"
                name="name"
                autoComplete="name"
                value={state.name}
                onChange={(e) => update('name', e.target.value)}
                onBlur={() => blur('name')}
                required
                className={inputClass(touched.name && errors.name)}
              />
            </Field>
            <Field label="Email" error={touched.email ? errors.email : undefined}>
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={state.email}
                onChange={(e) => update('email', e.target.value)}
                onBlur={() => blur('email')}
                required
                className={inputClass(touched.email && errors.email)}
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Perusahaan (opsional)" error={touched.company ? errors.company : undefined}>
              <input
                type="text"
                name="company"
                autoComplete="organization"
                value={state.company}
                onChange={(e) => update('company', e.target.value)}
                onBlur={() => blur('company')}
                className={inputClass(touched.company && errors.company)}
              />
            </Field>
            <Field label="Topik">
              <select
                name="topic"
                value={state.topic}
                onChange={(e) => update('topic', e.target.value as FormState['topic'])}
                className={inputClass(false)}
              >
                <option value="konsultasi">Konsultasi awal</option>
                <option value="proyek">Proyek baru</option>
                <option value="press">Press / media</option>
                <option value="lainnya">Lainnya</option>
              </select>
            </Field>
          </div>

          <Field label="Pesan" error={touched.message ? errors.message : undefined}>
            <textarea
              name="message"
              rows={5}
              maxLength={2000}
              value={state.message}
              onChange={(e) => update('message', e.target.value)}
              onBlur={() => blur('message')}
              required
              className={cn(inputClass(touched.message && errors.message), 'resize-y')}
            />
            <p className="mt-1 text-right text-xs text-mute-500">
              {state.message.length} / 2000
            </p>
          </Field>

          {/* Honeypot — tersembunyi dari manusia, dijangkau bot */}
          <div aria-hidden className="absolute -left-[10000px] top-auto h-0 w-0 overflow-hidden">
            <label>
              Jangan isi field ini
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={state.hp}
                onChange={(e) => update('hp', e.target.value)}
                name="hp"
              />
            </label>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-mute-500">
              Kami membalas dalam 1–2 hari kerja. Privasi Anda kami jaga sesuai{' '}
              <a className="underline underline-offset-2 hover:text-mute-200" href="#privasi">
                kebijakan privasi
              </a>
              .
            </p>
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn-primary disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {status === 'submitting' ? 'Mengirim…' : 'Kirim pesan'}
              <Send className="size-4" aria-hidden />
            </button>
          </div>

          {status === 'error' && (
            <div className="flex items-start gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-200">
              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
              <span>Terjadi kesalahan saat mengirim. Silakan coba lagi atau email langsung ke hello@gunalab.id.</span>
            </div>
          )}
        </form>
      )}
    </Card>
  );
}

function inputClass(hasError: boolean | string | undefined) {
  return cn(
    'w-full rounded-lg border bg-white/[0.03] px-3.5 py-2.5 text-sm text-mute-50 placeholder:text-mute-500 transition-colors focus:border-accent-cyan/60 focus:outline-none focus:ring-2 focus:ring-accent-cyan/20',
    hasError ? 'border-rose-500/50' : 'border-white/10',
  );
}

function Field({
  label,
  children,
  error,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-mute-300">{label}</span>
      <div className="mt-1.5">{children}</div>
      {error && <span className="mt-1 block text-xs text-rose-400">{error}</span>}
    </label>
  );
}
