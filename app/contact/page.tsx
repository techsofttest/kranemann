import Breadcrumb from "@/components/ui/Breadcrumb";
import ContactHeader from "@/components/contact/ContactHeader";
import ContactForm from "@/components/contact/ContactForm";
import ContactDetailsSidebar from "@/components/contact/ContactDetailsSidebar";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />

      <section className="mx-auto max-w-[1600px] px-6 pt-6 pb-16 lg:px-10 lg:pt-8 lg:pb-20">
        <ContactHeader />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
          <ContactForm />
          <ContactDetailsSidebar />
        </div>
      </section>
    </main>
  );
}
