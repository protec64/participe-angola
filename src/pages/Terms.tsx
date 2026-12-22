import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl mx-auto">
          <div className="bg-card text-card-foreground rounded-xl shadow-xl px-8 py-10">
            <h1 className="text-2xl font-bold mb-6">Termos de Utilização</h1>
            
            <div className="space-y-4 text-muted-foreground">
              <p>
                Ao aceder e utilizar este serviço de inquérito, concorda com os seguintes
                termos e condições.
              </p>
              
              <h2 className="text-lg font-semibold text-card-foreground mt-6">
                Aceitação dos Termos
              </h2>
              <p>
                Ao participar nos nossos inquéritos, declara ter lido e aceite integralmente
                estes Termos de Utilização e a nossa Política de Privacidade.
              </p>
              
              <h2 className="text-lg font-semibold text-card-foreground mt-6">
                Utilização do Serviço
              </h2>
              <p>
                Concorda em fornecer informações verdadeiras e precisas durante a participação
                nos inquéritos. O uso indevido do serviço pode resultar em bloqueio de acesso.
              </p>
              
              <h2 className="text-lg font-semibold text-card-foreground mt-6">
                Propriedade Intelectual
              </h2>
              <p>
                Todo o conteúdo deste site, incluindo textos, imagens e design, é de propriedade 
                exclusiva e protegido por leis de direitos de autor.
              </p>
              
              <h2 className="text-lg font-semibold text-card-foreground mt-6">
                Limitação de Responsabilidade
              </h2>
              <p>
                Não nos responsabilizamos por quaisquer danos directos ou indirectos decorrentes
                do uso deste serviço.
              </p>
              
              <h2 className="text-lg font-semibold text-card-foreground mt-6">
                Alterações nos Termos
              </h2>
              <p>
                Reservamo-nos o direito de modificar estes termos a qualquer momento. 
                As alterações entrarão em vigor imediatamente após a sua publicação.
              </p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Terms;
