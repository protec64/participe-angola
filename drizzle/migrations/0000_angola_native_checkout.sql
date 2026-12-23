alter table public.orders drop constraint orders_currency_check, drop constraint orders_phone_check, drop constraint orders_province_check, drop constraint orders_payment_method_check;
alter table public.orders alter column currency set default 'AOA', alter column order_number set default ('AO'::text || nextval('public.order_numbers'::regclass));
alter table public.orders
 add constraint orders_currency_check check (currency = 'AOA'),
 add constraint orders_phone_check check (phone ~ '^2449[0-9]{8}$'),
 add constraint orders_province_check check (province in ('Bengo','Benguela','Bié','Cabinda','Cuando','Cubango','Cuanza Norte','Cuanza Sul','Cunene','Huambo','Huíla','Icolo e Bengo','Luanda','Lunda Norte','Lunda Sul','Malanje','Moxico','Moxico Leste','Namibe','Uíge','Zaire')),
 add constraint orders_payment_method_check check (payment_method is null or payment_method in ('Multicaixa Express','Unitel Money','Afrimoney','Transferência bancária','Outro'));
alter table public.checkout_settings alter column store_name set default 'Xiaomi';
drop trigger if exists checkout_admin_signup on auth.users;
create trigger checkout_admin_signup after insert or update of email_confirmed_at on auth.users for each row execute function public.assign_checkout_admin();