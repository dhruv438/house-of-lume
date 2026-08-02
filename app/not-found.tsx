import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 bg-background">
      <div className="space-y-6 max-w-md">
        <h1 className="font-display text-8xl md:text-9xl text-charcoal opacity-20">404</h1>
        <h2 className="font-display text-3xl md:text-4xl text-charcoal">Page Not Found</h2>
        <p className="font-body text-muted text-base tracking-wide">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <div className="pt-8">
          <Link href="/">
            <Button className="w-full sm:w-auto px-12">Return to Homepage</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
