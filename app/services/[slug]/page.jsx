import { notFound } from 'next/navigation';
import ServiceLanding from '../../../src/components/ServiceLanding';
import JsonLd from '../../../src/components/JsonLd';
import { servicePages, servicePath } from '../../../src/data/servicePages';
import { pageMetadata, serviceSchema } from '../../../src/utils/seo';
export const dynamicParams = false;
export const generateStaticParams = () => servicePages.map(({slug})=>({slug}));
async function getService(params){const {slug}=await params;return servicePages.find(s=>s.slug===slug) || notFound();}
export async function generateMetadata({params}){const s=await getService(params);return pageMetadata({title:s.name+' | Studio Blindfold',description:s.description,path:servicePath(s.slug)});}
export default async function Page({params}){const service=await getService(params);return <><JsonLd data={serviceSchema(service)}/><ServiceLanding service={service}/></>;}
