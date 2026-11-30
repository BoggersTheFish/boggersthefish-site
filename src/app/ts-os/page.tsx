import { ArchiveRedirect, archiveRedirectMetadata } from "@/components/ArchiveRedirect";

const target = "/projects/ts-core/";
export const metadata = archiveRedirectMetadata(target);

export default function Page() {
  return <ArchiveRedirect href={target} title="TS-Core" />;
}
