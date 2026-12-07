import Breadcrumb from "@/components/ui/Breadcrumb";
import ResourcesHubView from "@/components/resources/ResourcesHubView";

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Resources" },
        ]}
      />

      <ResourcesHubView />
    </main>
  );
}
