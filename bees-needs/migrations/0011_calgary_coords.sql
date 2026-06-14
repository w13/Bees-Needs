-- Default apiary region is Calgary (YYC); align seed site coordinates for weather.
UPDATE sites SET lat = 51.0461634, lon = -114.0849519 WHERE id = 'rooftop-downtown';
UPDATE sites SET lat = 51.0382890, lon = -114.0876230 WHERE id = 'community-garden';
UPDATE sites SET lat = 51.0418920, lon = -114.0621040 WHERE id = 'warehouse-roof';
