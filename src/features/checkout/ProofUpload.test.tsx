import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ProofUpload } from './ProofUpload';
const invoke = vi.hoisted(() => vi.fn());
vi.mock('./api', () => ({ invoke }));
function setup(received = false) { render(<QueryClientProvider client={new QueryClient({defaultOptions:{queries:{retry:false}}})}><ProofUpload capability="11111111-1111-4111-8111-111111111111" received={received}/></QueryClientProvider>); }
beforeEach(() => { cleanup(); invoke.mockReset(); });
describe('comprovativos de Angola', () => {
  for (const [name, type] of [['pagamento.jpg','image/jpeg'],['pagamento.png','image/png'],['pagamento.pdf','application/pdf']]) {
    it(`associa ${name} à chave da encomenda sem confirmar pagamento`, async () => {
      invoke.mockResolvedValue({ok:true}); setup();
      fireEvent.change(screen.getByLabelText('Seleccione o comprovativo'), {target:{files:[new File(['proof'],name,{type})]}});
      fireEvent.click(screen.getByRole('button',{name:/^Enviar comprovativo$/}));
      await waitFor(() => expect(screen.getByText('O seu pagamento encontra-se em verificação.')).toBeInTheDocument());
      expect(invoke).toHaveBeenCalledTimes(1); const [endpoint,body] = invoke.mock.calls[0];
      expect(endpoint).toBe('payment-proof'); expect(body.get('capability')).toBe('11111111-1111-4111-8111-111111111111'); expect(body.get('file').name).toBe(name);
      expect(body.get('status')).toBeNull();
    });
  }
  it('recusa formatos não permitidos e não envia', () => {
    setup(); fireEvent.change(screen.getByLabelText('Seleccione o comprovativo'), {target:{files:[new File(['x'],'x.html',{type:'text/html'})]}});
    expect(screen.getByRole('alert')).toHaveTextContent('JPG, PNG ou PDF'); expect(screen.getByRole('button',{name:/^Enviar comprovativo$/})).toBeDisabled(); expect(invoke).not.toHaveBeenCalled();
  });
  it('mantém a confirmação de recepção ao recuperar a encomenda', () => { setup(true); expect(screen.getByText('Comprovativo recebido com sucesso!')).toBeInTheDocument(); });
  it('não anuncia sucesso quando o envio falha', async () => {
    invoke.mockRejectedValue(new Error('Envio indisponível')); setup(); fireEvent.change(screen.getByLabelText('Seleccione o comprovativo'), {target:{files:[new File(['x'],'x.png',{type:'image/png'})]}}); fireEvent.click(screen.getByRole('button',{name:/^Enviar comprovativo$/}));
    await waitFor(()=>expect(screen.getByRole('alert')).toHaveTextContent('Envio indisponível')); expect(screen.queryByText('Comprovativo recebido com sucesso!')).not.toBeInTheDocument();
  });
});
