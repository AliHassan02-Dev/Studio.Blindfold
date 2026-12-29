import AuthorsPage from '../../src/components/AuthorsPage';
import JsonLd from '../../src/components/JsonLd';
import { authorsSchema, pageMetadata } from '../../src/utils/seo';

const title = 'Book Cover Design & Book Trailers for Authors | Studio Blindfold';
const description =
  'Book covers, full print jackets and short book trailers for authors and publishers. See finished work, then get a quote.';

export const metadata = pageMetadata({
  title,
  description,
  path: '/authors',
  image: '/assets/share/authors.jpg',
  imageAlt: 'Four book covers designed by Studio Blindfold',
});

export default function Page() {
  return (
    <>
      <JsonLd data={authorsSchema({ title, description })} />
      <AuthorsPage />
    </>
  );
}
