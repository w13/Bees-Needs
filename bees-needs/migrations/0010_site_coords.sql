-- Backfill coordinates for seed sites (urban SF apiaries) so weather works without geocoding.
UPDATE sites SET lat = 37.7548234, lon = -122.4420976 WHERE id = 'rooftop-downtown' AND lat IS NULL;
UPDATE sites SET lat = 37.7530434, lon = -122.4083673 WHERE id = 'community-garden' AND lat IS NULL;
UPDATE sites SET lat = 37.7708050, lon = -122.4061940 WHERE id = 'warehouse-roof' AND lat IS NULL;
