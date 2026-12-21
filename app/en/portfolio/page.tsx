import { Archive, meta } from "../../Archive";
export const metadata = meta(true, 2);
export default function Page() {
  return <Archive en={true} index={2} />;
}
