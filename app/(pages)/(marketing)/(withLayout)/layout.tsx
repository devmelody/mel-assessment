import Container from "@/app/Components/Container";
import FootUserNavigation from "@/app/Components/FootUserNavigation";
import TopBar from "@/app/Components/TopBar";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="min-h-screen bg-surface">
      <div className="fixed top-0 inset-x-0 z-9999">
        <TopBar />
      </div>
      <div className="fixed bottom-4 inset-x-0 mx-1.5 md:mx-auto md:max-w-max rounded-full overflow-hidden z-9998">
        <FootUserNavigation />
      </div>
      <div className="py-22 ">
        <Container>{children}</Container>
      </div>
    </main>
  );
};

export default layout;
