import { ArchiveRedirect, archiveRedirectMetadata } from "@/components/ArchiveRedirect";

const target = "/about/";
export const metadata = archiveRedirectMetadata(target);

export default function Page() {
  return <ArchiveRedirect href={target} title="About" />;
}
