import BookCoversPage from '../../../src/components/BookCoversPage';
import { pageMetadata } from '../../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Book Cover Design Portfolio | Studio Blindfold — Professional Book Cover Designer',
  description:
    "Browse Studio Blindfold's professional book cover design portfolio. Custom book cover design services for authors, publishers, and self-published writers worldwide.",
  path: '/work/book-covers',
});

export default function Page() {
  return <BookCoversPage />;
}
