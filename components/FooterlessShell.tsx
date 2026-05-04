import { BookingHeader } from "@/components/BookingHeader";
import { Footer } from "@/components/Footer";

type FooterlessShellProps = {
  title: string;
  children: React.ReactNode;
};

export function BookingShell({ title, children }: FooterlessShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <BookingHeader title={title} />
      {children}
      <Footer />
    </div>
  );
}
