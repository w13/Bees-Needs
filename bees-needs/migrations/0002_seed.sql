INSERT INTO sites (id, name, address, constraints_json, sort_order) VALUES
('rooftop-downtown', 'Downtown Rooftop Apiary', '142 Market St, Rooftop Level 8', '["Freight elevator required — call building manager 30 min ahead","Gate code: 4821#","Parking: loading zone on Fremont St, 15-min limit"]', 0),
('community-garden', 'Mission Community Garden', '2800 24th St, rear plot', '["Pedestrian gate only — no vehicle access","Carry gear max 200 ft from street parking","Notify garden coordinator before visits"]', 1),
('warehouse-roof', 'SOMA Warehouse Roof', '900 Brannan St, Roof Access B', '["Roof hatch — narrow ladder, pack light","Hard hat required on roof","Best access before 10am (delivery traffic)"]', 2);

INSERT INTO hives (site_id, deep_brood_boxes, honey_supers, frames_per_box, sort_order) VALUES
('rooftop-downtown', 2, 1, 10, 0),
('rooftop-downtown', 2, 2, 10, 1),
('community-garden', 1, 0, 10, 0),
('warehouse-roof', 2, 3, 10, 0),
('warehouse-roof', 2, 1, 10, 1),
('warehouse-roof', 1, 0, 10, 2);
