import CorporateNavbar from "@/components/CorporateNavbar";
import HeroSection from "@/components/HeroSection";
import EnterpriseClients from "@/components/EnterpriseClients";
import LeadGenStrategies from "@/components/LeadGenStrategies";
import AIDataScraping from "@/components/AIDataScraping";
import ConversionMetrics from "@/components/ConversionMetrics";
import AppointmentSetting from "@/components/AppointmentSetting";
import CRMIntegrations from "@/components/CRMIntegrations";
import ExecutiveImage from "@/components/ExecutiveImage";
import RevenueCounters from "@/components/RevenueCounters";
import SalesBlog from "@/components/SalesBlog";
import SecurityCompliance from "@/components/SecurityCompliance";
import Testimonials from "@/components/Testimonials";
import AuditCTAFooter from "@/components/AuditCTAFooter";

const Index = () => {
  return (
    <div className="bg-surface-dark">
      <CorporateNavbar />
      <HeroSection />
      <EnterpriseClients />
      <LeadGenStrategies />
      <AIDataScraping />
      <ConversionMetrics />
      <AppointmentSetting />
      <CRMIntegrations />
      <ExecutiveImage />
      <RevenueCounters />
      <SalesBlog />
      <SecurityCompliance />
      <Testimonials />
      <AuditCTAFooter />
    </div>
  );
};

export default Index;
