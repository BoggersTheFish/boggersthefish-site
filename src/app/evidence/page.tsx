import { ArchiveRedirect, archiveRedirectMetadata } from "@/components/ArchiveRedirect";

const target = "/proof-bank/";
export const metadata = archiveRedirectMetadata(target);

export default function Page() {
  return <ArchiveRedirect href={target} title="the Proof bank" />;
}
