import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Privacy = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl mx-auto">
          <div className="bg-card text-card-foreground rounded-xl shadow-xl px-8 py-10">
            <h1 className="text-2xl font-bold mb-6">Política de Privacidade</h1>
            
            <div className="space-y-4 text-muted-foreground">
              <p>
                Esta Política de Privacidade descreve como as suas informações pessoais são recolhidas,
                usadas e partilhadas quando utiliza o nosso serviço de inquérito.
              </p>
              
              <h2 className="text-lg font-semibold text-card-foreground mt-6">
                Informações Recolhidas
              </h2>
              <p>
                Recolhemos informações que nos fornece directamente ao participar nos nossos inquéritos,
                incluindo as suas respostas e preferências.
              </p>
              
              <h2 className="text-lg font-semibold text-card-foreground mt-6">
                Utilização das Informações
              </h2>
              <p>
                Utilizamos as informações recolhidas para melhorar os nossos produtos e serviços,
                personalizar a sua experiência e enviar comunicações relevantes.
              </p>
              
              <h2 className="text-lg font-semibold text-card-foreground mt-6">
                Partilha de Dados
              </h2>
              <p>
                Não vendemos ou partilhamos as suas informações pessoais com terceiros,
                excepto quando necessário para cumprir obrigações legais.
              </p>
              
              <h2 className="text-lg font-semibold text-card-foreground mt-6">
                Os Seus Direitos
              </h2>
              <p>
                Tem o direito de aceder, corrigir ou eliminar as suas informações pessoais
                a qualquer momento. Entre em contacto connosco para exercer esses direitos.
              </p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Privacy;
