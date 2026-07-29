import BookCoversPage from '../../../src/components/BookCoversPage';

export const metadata = {
  title: 'Book Cover Design Portfolio | Studio Blindfold — Professional Book Cover Designer',
  description:
    "Browse Studio Blindfold's professional book cover design portfolio. Custom book cover design services for authors, publishers, and self-published writers across the US and Canada.",
  alternates: {
    canonical: 'https://studioblindfold.com/work/book-covers',
  },
};

export default function Page(props) {
  return <BookCoversPage {...props} />;
}
