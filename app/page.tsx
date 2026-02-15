import Hero from '@/components/Hero';
import LinkCard from '@/components/LinkCard';
import Footer from '@/components/Footer';
import ScheduleTable from '@/components/ScheduleTable';
import { documentLinks } from '@/lib/links';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Main Content */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-display font-bold gradient-text mb-4">
            Akses Dokumen Akreditasi
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Pilih kategori dokumen yang ingin Anda akses. Semua dokumen tersimpan dengan aman dan dapat diakses kapan saja.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {documentLinks.map((link, index) => (
            <LinkCard
              key={link.id}
              title={link.title}
              description={link.description}
              url={link.url}
              iconName={link.iconName}
              gradient={link.gradient}
              index={index}
            />
          ))}


        </div>

        {/* Schedule Section */}
        <section className="mt-16 mb-12">
          <ScheduleTable />
        </section>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
