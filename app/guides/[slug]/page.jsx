import { notFound } from 'next/navigation';
import GuidePages from '../../../src/components/GuidePages';
import JsonLd from '../../../src/components/JsonLd';
import { guides, guidePath } from '../../../src/data/guides';
import { pageMetadata, SITE_URL, ORGANIZATION_ID } from '../../../src/utils/seo';
export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({slug}) => ({slug}));
async function getGuide(params){const {slug}=await params;return guides.find(g=>g.slug===slug)||notFound();}
export async function generateMetadata({params}){const g=await getGuide(params);return pageMetadata({title:g.title+' | Studio Blindfold',description:g.description,path:guidePath(g.slug)});}
export default async function Page({params}){
  const guide=await getGuide(params);
  const url=SITE_URL+guidePath(guide.slug);
  return <><JsonLd data={{'@context':'https://schema.org','@type':'Article',headline:guide.title,description:guide.description,url,mainEntityOfPage:url,author:{'@id':ORGANIZATION_ID},publisher:{'@id':ORGANIZATION_ID},inLanguage:'en'}}/><GuidePages guide={guide}/></>;
}
