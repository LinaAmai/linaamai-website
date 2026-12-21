import { Archive, meta } from "../Archive";
export const metadata = meta(false, 3);
export default function Page() {
  return <Archive en={false} index={3} />;
}
