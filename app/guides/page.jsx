import GuidePages from '../../src/components/GuidePages';
import { pageMetadata } from '../../src/utils/seo';
export const metadata = pageMetadata({
  title: 'Creative project guides for authors, businesses & agencies | Studio Blindfold',
  description: 'Practical checklists for preparing book covers, website redesigns and white-label creative partnerships.',
  path: '/guides'
});
export default function Page(){ return <GuidePages/>; }
