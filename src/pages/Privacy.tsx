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
                Esta Política de Privacidade descreve como suas informações pessoais são coletadas, 
                usadas e compartilhadas quando você utiliza nosso serviço de pesquisa.
              </p>
              
              <h2 className="text-lg font-semibold text-card-foreground mt-6">
                Informações Coletadas
              </h2>
              <p>
                Coletamos informações que você nos fornece diretamente ao participar de nossas pesquisas, 
                incluindo suas respostas e preferências.
              </p>
              
              <h2 className="text-lg font-semibold text-card-foreground mt-6">
                Uso das Informações
              </h2>
              <p>
                Utilizamos as informações coletadas para melhorar nossos produtos e serviços, 
                personalizar sua experiência e enviar comunicações relevantes.
              </p>
              
              <h2 className="text-lg font-semibold text-card-foreground mt-6">
                Compartilhamento de Dados
              </h2>
              <p>
                Não vendemos ou compartilhamos suas informações pessoais com terceiros, 
                exceto quando necessário para cumprir obrigações legais.
              </p>
              
              <h2 className="text-lg font-semibold text-card-foreground mt-6">
                Seus Direitos
              </h2>
              <p>
                Você tem o direito de acessar, corrigir ou excluir suas informações pessoais 
                a qualquer momento. Entre em contato conosco para exercer esses direitos.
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
