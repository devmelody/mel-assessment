import Container from "@/app/Components/Container";
import TopBar from "@/app/Components/TopBar";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-surface">
      <div className="fixed top-0 inset-x-0">
        <TopBar />
      </div>
      <div className="pt-22">
        <Container>{children}</Container>
      </div>
    </div>
  );
};

export default layout;
