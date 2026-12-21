import { Archive, meta } from "../../Archive";
export const metadata = meta(true, 0);
export default function Page() {
  return <Archive en={true} index={0} />;
}
