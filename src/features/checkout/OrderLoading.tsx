import { LoaderCircle } from 'lucide-react';

export function OrderLoading() {
 return <div role="status" aria-label="A carregar a encomenda" className="flex items-center justify-center py-8">
  <LoaderCircle aria-hidden="true" className="h-12 w-12 animate-spin text-primary motion-reduce:animate-none" />
  <span className="sr-only">A carregar a encomenda</span>
 </div>;
}