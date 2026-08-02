interface BadgeProps {
  children: React.ReactNode;
  variant?: 'gold' | 'ember' | 'outline' | 'success' | 'error';
  className?: string;
  style?: React.CSSProperties;
}

export default function Badge({ children, variant = 'outline', className = '', style }: BadgeProps) {
  const variantMap: Record<string, React.CSSProperties> = {
    gold:    { background: 'var(--gold)', color: 'var(--ember)', border: 'none' },
    ember:   { background: 'var(--ember)', color: 'var(--cream)', border: 'none' },
    outline: { background: 'transparent', color: 'var(--muted)', border: '1px solid var(--border-color)' },
    success: { background: '#d4edda', color: '#3D7A4F', border: 'none' },
    error:   { background: '#ffdad6', color: 'var(--error)', border: 'none' },
  };

  return (
    <span
      className={`badge ${className}`}
      style={{ ...variantMap[variant], ...style }}
    >
      {children}
    </span>
  );
}
