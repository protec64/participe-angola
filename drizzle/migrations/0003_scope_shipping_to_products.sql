ALTER TABLE public.shipping_methods ADD COLUMN product_legacy_ids integer[];
ALTER TABLE public.shipping_methods ADD CONSTRAINT shipping_product_scope CHECK (product_legacy_ids IS NULL OR (cardinality(product_legacy_ids)>0 AND product_legacy_ids <@ ARRAY[1,2,3,4,5] AND array_position(product_legacy_ids,NULL) IS NULL));
UPDATE public.shipping_methods SET product_legacy_ids=ARRAY[1,2] WHERE id IN ('1a7cd512-fe96-4df6-88d5-b5720651f456','0e040f22-1f86-448f-8fcf-badac315ae04');
DO $$ DECLARE definition text; old_clause text := 'and (nationwide or (p_data->>''province'')=any(provinces))'; BEGIN
 SELECT pg_get_functiondef('public.create_manual_order(text,jsonb)'::regprocedure) INTO definition;
 IF position(old_clause IN definition)=0 THEN RAISE EXCEPTION 'Expected shipping validation missing'; END IF;
 definition := replace(definition, old_clause, old_clause || ' and (product_legacy_ids is null or p.legacy_id=any(product_legacy_ids))');
 EXECUTE definition;
END $$;