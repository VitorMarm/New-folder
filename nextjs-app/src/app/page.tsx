import { SignInButton, SignUpButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-900 text-white flex flex-col items-center justify-center px-6">
      <main className="max-w-4xl mx-auto text-center space-y-8">
        {/* Título Principal */}
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold">
            Bem-vindo ao{" "}
            <span className="text-blue-400">uHabit</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Construa novos hábitos com a ajuda da inteligência artificial.
            <br />
            Crie seu plano, acompanhe sua evolução e transforme sua rotina.
          </p>
        </div>

        {/* Call-to-Action Box */}
        <div className="mt-16 bg-gray-800 rounded-lg p-8 max-w-2xl mx-auto shadow-2xl border border-gray-700">
          <h2 className="text-3xl font-bold mb-4 text-white">
            Comece Hoje
          </h2>
          
          <p className="text-gray-300 mb-6 text-lg">
            Cadastre-se ou faça login para criar seu plano de hábitos personalizado.
          </p>
          
          <p className="text-gray-400 text-sm mb-6">
            Use os botões no topo da página para começar! 👆
          </p>
          
          {/* Botões de Teste para Modal */}
          <div className="flex gap-4 justify-center">
            <SignInButton mode="modal">
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                Fazer Login
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                Criar Conta
              </button>
            </SignUpButton>
          </div>
        </div>
      </main>
    </div>
  );
}
