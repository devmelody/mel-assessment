const Container = ({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div className={`mx-4 xl:max-w-[1240px] md:mx-6 xl:mx-auto ${className}`}>
      {children}
    </div>
  );
};

export default Container;
