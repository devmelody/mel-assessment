import VerifyClient from "./VerifyClient";

const page = async (props: PageProps<"/auth/verify-account/[token]">) => {
  const { token } = await props.params;
  return (
    <main className="h-screen bg-surface">
      <VerifyClient token={token} />
    </main>
  );
};

export default page;
