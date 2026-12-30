-- Neutral example of the two-column, one-row preview frame, serialized as cols.
SELECT 'demo'::text AS domain, jsonb_build_object('title','Archive','total',0,'highlights','[]'::jsonb,'groups','[]'::jsonb,'tabs','[]'::jsonb) AS preview;
