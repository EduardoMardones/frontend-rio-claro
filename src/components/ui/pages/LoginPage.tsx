import LoginForm from "../LoginForm";

export default function LoginPage() {
  

  

  return (
    <div>
    <header className="bg-[#ffffff] border-b border-[#e9edf5] px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">

          {/* River Logo */}
          <div className="w-12 h-12 bg-[#23306a] rounded-full flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 bg-[#23306a] rounded-full relative">
                    <div className="absolute inset-1 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>

          <h1 className="text-[#2a467e] text-2xl font-semibold">
            Monitoreo Río Claro
          </h1>
        </div>
        </div>
    </header>
    <div className="min-h-screen" style={{ backgroundColor: "#f1f7fd" }}>
      <LoginForm />
    </div>
    </div>
  );
}
