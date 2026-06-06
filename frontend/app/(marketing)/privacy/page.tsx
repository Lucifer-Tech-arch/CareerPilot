import InformationSection from "@/components/privacy/InformationSection";
import PrivacyPage from "@/components/privacy/PrivacyPage";

export default function Privacypage() {
    return (
        <div className="bg-linear-to-b from-blue-50 to-white min-h-screen">
        <PrivacyPage />
        <InformationSection />
        </div>
    );
}