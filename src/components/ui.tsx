import type { ReactNode } from 'react';
import { Link } from '../lib/router';
import type { NotionStatus } from '../lib/mastery';
import { Icon } from './Icon';

export const STATUS_LABEL: Record<NotionStatus, string> = {
  new: 'À découvrir',
  progress: 'En cours',
  review: 'À revoir',
  mastered: 'Maîtrisée',
};

export function PageHead({ back, title, sub, children }: { back?: { to: string; label: string }; title: ReactNode; sub?: ReactNode; children?: ReactNode }) {
  return (
    <header className="page-head">
      {back && (
        <Link to={back.to} className="crumb">
          <Icon name="left" size={16} />
          {back.label}
        </Link>
      )}
      <h1 className="page-title">{title}</h1>
      {sub && <p className="page-sub">{sub}</p>}
      {children}
    </header>
  );
}

export function Meter({ value, label }: { value: number; label?: string }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={label ?? 'Progression'}>
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}

export function StatusDot({ status }: { status: NotionStatus }) {
  return <span className="dot" data-s={status} aria-hidden="true" />;
}

export function StatusTag({ status }: { status: NotionStatus }) {
  return (
    <span className="tag" data-s={status}>
      {STATUS_LABEL[status]}
    </span>
  );
}

export function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="control">
      <span className="control-label">{label}</span>
      <div className="seg" role="group" aria-label={label}>
        {options.map((o) => (
          <button key={String(o.value)} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <p className="empty-title">{title}</p>
      {children}
    </div>
  );
}
