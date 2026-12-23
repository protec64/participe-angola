import { assertEquals } from 'https://deno.land/std@0.224.0/assert/mod.ts';
import { hash,receipt } from '../_shared/manual.ts';
Deno.test('capability hashes are stable for duplicate submissions',async()=>{assertEquals(await hash('test-order'),await hash('test-order'));assertEquals((await hash('test-order'))===(await hash('other-order')),false);});
Deno.test('guest receipt never includes personal, attribution or payment details',()=>{const result=receipt({id:'a',order_number:'MZ1',product_name:'Telemóvel',customer_name:'Private',phone:'private',email:'private',paid_by:'private',capability_hash:'private',fbclid:'private'});assertEquals('phone' in result,false);assertEquals('capability_hash' in result,false);assertEquals('paid_by' in result,false);assertEquals(result.order_number,'MZ1');});
