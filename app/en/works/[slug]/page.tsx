import { notFound } from "next/navigation";
import { Archive, meta } from "../../../Archive";
import { ids, slug } from "../../../data/archive";

type Props = { params: Promise<{slug:string}> };
export function generateStaticParams() {
  return ids.map(id => ({slug:slug(id)}));
}
async function resolve({params}:Props) {
  const key = (await params).slug;
  return ids.find(id => slug(id)===key) ?? notFound();
}
export async function generateMetadata(props:Props) {
  return meta(true,1,await resolve(props));
}
export default async function Page(props:Props) {
  return <Archive en={true} index={1} id={await resolve(props)} />;
}
