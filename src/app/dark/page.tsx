import type { Metadata } from 'next';
import OnePage from '@/components/OnePage';

// The dark version of the same page, kept for comparison. Not indexed.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function Dark() {
  return <OnePage theme="dark" />;
}
