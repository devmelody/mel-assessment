import IDClient from "./Components/IDClient";

const page = async ({ params }: PageProps<"/property/[id]">) => {
  const { id } = await params;

  return <IDClient id={id} />;
};

export default page;
