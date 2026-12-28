// app/terms-of-service/page.tsx — text lives in content/legal/terms-of-service.md

import LegalPage from "@/components/LegalPage";
import { getLegalDoc } from "@/lib/content";

export default function TermsPage() {
  return <LegalPage doc={getLegalDoc("terms-of-service")} />;
}
