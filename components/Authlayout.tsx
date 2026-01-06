type AuthLayoutProps = {
  title: string;
  subtitle: React.ReactNode;
  children: React.ReactNode;
};

export default function Authlayout({
  title,
  subtitle,
  children,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100 px-4">
      <div className="mt-2 mb-2 w-full max-w-md space-y-6 bg-white border rounded-4xl px-10 py-8">
        <div>
          <h1 className="text-4xl font-semibold text-gray-500 px-4 py-2">{title}</h1>
          
          <p className=" px-4text-sm mt-1 text-gray-950 px-4">{subtitle}</p>
        </div>

        {children}
      </div>
    </div>
  );
}
