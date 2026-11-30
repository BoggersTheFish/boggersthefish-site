import { ArchiveRedirect, archiveRedirectMetadata } from "@/components/ArchiveRedirect";

const target = "/research/";
export const metadata = archiveRedirectMetadata(target);

export default function Page() {
  return <ArchiveRedirect href={target} title="Research" />;
}
