// app/privacy-policy/page.tsx — text lives in content/legal/privacy-policy.md

import LegalPage from "@/components/LegalPage";
import { getLegalDoc } from "@/lib/content";

export default function PrivacyPage() {
  return <LegalPage doc={getLegalDoc("privacy-policy")} />;
}
