-- LUMEN Gallery — seed data. Run after schema.sql.

insert into categories (id, label) values
  ('all', 'All Works'),
  ('Digital', 'Digital'),
  ('Abstract', 'Abstract'),
  ('Nature', 'Nature'),
  ('Sci-Fi', 'Sci-Fi'),
  ('Modern', 'Modern'),
  ('Fantasy', 'Fantasy')
on conflict (id) do nothing;

insert into artists (name, country, avatar, bio, artworks) values
  ('Mira Solane', 'France', 'https://i.pravatar.cc/200?img=32', 'Explores colour theory through the lens of digital decay and analogue film grain.', 24),
  ('Kaito Reyes', 'Japan', 'https://i.pravatar.cc/200?img=15', 'Sculpts speculative futures from salvaged electronics and neon light.', 31),
  ('Amara Cole', 'Kenya', 'https://i.pravatar.cc/200?img=47', 'Paints the natural world as it changes — one slow, quiet season at a time.', 18),
  ('Théo Laurent', 'Belgium', 'https://i.pravatar.cc/200?img=11', 'Interrogates power and transparency through architectural portraiture.', 22),
  ('Ingrid Solberg', 'Norway', 'https://i.pravatar.cc/200?img=45', 'Builds invented mythologies rooted in Nordic folklore and migration.', 27),
  ('Priya Nandan', 'India', 'https://i.pravatar.cc/200?img=26', 'Generative artist translating environmental data into living compositions.', 35);

insert into artworks (title, artist, category, year, image, description, likes) values
  ('Chromatic Drift', 'Mira Solane', 'Abstract', 2025, 'https://picsum.photos/seed/lumen1/900/1100', 'A study in colour bleeding across time — layers of pigment interrupted by digital noise, evoking memory as an unstable medium.', 342),
  ('Neon Sanctuary', 'Kaito Reyes', 'Sci-Fi', 2024, 'https://picsum.photos/seed/lumen2/900/1200', 'A shrine built from discarded circuitry, imagining worship in a post-organic future.', 519),
  ('Verdant Hour', 'Amara Cole', 'Nature', 2023, 'https://picsum.photos/seed/lumen3/900/1000', 'The last hour of daylight rendered as a slow collapse of green into gold.', 271),
  ('Glass Monarch', 'Théo Laurent', 'Modern', 2025, 'https://picsum.photos/seed/lumen4/900/1150', 'A portrait fractured through architectural glass, questioning authority and transparency.', 408),
  ('The Wandering Spire', 'Ingrid Solberg', 'Fantasy', 2022, 'https://picsum.photos/seed/lumen5/900/1080', 'A tower that migrates with the seasons, drawn from a myth the artist invented in childhood.', 615),
  ('Data Bloom', 'Priya Nandan', 'Digital', 2024, 'https://picsum.photos/seed/lumen6/900/1200', 'Generative petals grown from live weather data over the Bay of Bengal.', 388),
  ('Obsidian Choir', 'Mateus Rocha', 'Abstract', 2023, 'https://picsum.photos/seed/lumen7/900/1050', 'Sound made visible — waveforms of a funeral hymn cast in matte black resin.', 297),
  ('Tidal Machine', 'Elin Kask', 'Sci-Fi', 2025, 'https://picsum.photos/seed/lumen8/900/1180', 'A speculative device that harvests moonlight, imagined for a coastal settlement in 2140.', 452),
  ('Quiet Orchard', 'Noah Fischer', 'Nature', 2021, 'https://picsum.photos/seed/lumen9/900/1100', 'Twelve apple trees painted from memory, each one slightly wrong on purpose.', 233),
  ('Marble Interface', 'Sofia Bianchi', 'Modern', 2024, 'https://picsum.photos/seed/lumen10/900/1130', 'Classical sculpture reimagined with a UI overlay — the body as an operating system.', 361),
  ('Ember Kingdom', 'Chidi Okafor', 'Fantasy', 2022, 'https://picsum.photos/seed/lumen11/900/1090', 'The last court of a kingdom built entirely from coal and firelight.', 480),
  ('Synthetic Bloom', 'Han Ji-woo', 'Digital', 2025, 'https://picsum.photos/seed/lumen12/900/1160', 'A garden that only exists as code, rendered fresh on every visit.', 529);

insert into testimonials (name, role, photo, review, rating) values
  ('Eleanor Voss', 'Collector', 'https://i.pravatar.cc/150?img=5', 'LUMEN is the first digital gallery that made me forget I was staring at a screen. The exhibition room is spellbinding.', 5),
  ('Marcus Webb', 'Curator, Ashfield Institute', 'https://i.pravatar.cc/150?img=8', 'A remarkably tactile way to browse art online. The transitions feel considered rather than decorative.', 5),
  ('Naomi Ilić', 'Artist', 'https://i.pravatar.cc/150?img=9', 'My work has never had a home this beautiful. It feels like walking through a real gallery at midnight.', 4),
  ('Dev Patel', 'Design Director', 'https://i.pravatar.cc/150?img=12', 'Every micro-interaction earns its place. This is what premium actually looks like on the web.', 5);

insert into faqs (question, answer) values
  ('Is LUMEN a physical or digital gallery?', 'LUMEN is a fully digital gallery — a curated 3D space where you can browse, rotate, and inspect artworks from anywhere in the world.'),
  ('Can I purchase artworks directly through the site?', 'This preview build focuses on the browsing experience. Acquisition enquiries can be routed through an artist''s profile in a future release.'),
  ('How often is the collection updated?', 'New pieces are rotated into the Featured Artworks section monthly, alongside seasonal additions to the 3D exhibition room.'),
  ('Does the 3D room work on mobile devices?', 'Yes — the exhibition room is fully touch-enabled, though we recommend a larger screen for the most immersive experience.'),
  ('Who are the artists featured on LUMEN?', 'A rotating collective of emerging and established artists across digital, abstract, and figurative disciplines from around the world.');
