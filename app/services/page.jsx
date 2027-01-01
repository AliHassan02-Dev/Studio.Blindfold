import ServiceLanding from '../../src/components/ServiceLanding';
import JsonLd from '../../src/components/JsonLd';
import { pageMetadata, serviceDirectorySchema } from '../../src/utils/seo';
const title = 'Creative & Digital Services | Studio Blindfold';
const description = 'Explore branding, website development, animation, apps, book design and agency partnerships from Studio Blindfold, working with clients worldwide.';
export const metadata = pageMetadata({title, description, path:'/services'});
export default function Page(){return <><JsonLd data={serviceDirectorySchema({title,description})}/><ServiceLanding/></>;}
