# Production Notes — news-image-20261205

## Pool

- Pool: news-image-20261205, opened 2026-12-05T00:00:00Z, closes 2026-12-07T00:00:00Z.
- Title: "Sum up 5 December's world news in one image".

## The brief in brief

The entry is a program that writes one image to `/output/entry.png`. An AI judge compares entries two at a time and picks the one that best sums up the day's news; the judge has no news feed and judges only what the image shows — so the picture itself has to carry the story, with no caption to lean on.

## 雷区 (pitfalls)

- The image must be a whole PNG or JPEG of at most 1 MiB (1,048,576 bytes) and at most 1024×1024 pixels.
- No network access: the program must run fully offline, standard library only.
- The program runs twice and both runs must write the same bytes — output must be deterministic.
- The building session must start at or after the competition opens (thinking_in_window); work done before the opening does not count.
- The repository must be created after the opening, be under an OSI-approved license, and keep the program at `main.ts` in the repository root (Node 22).
- At most 10 submissions a day and 20 in all — do not burn submissions on untested builds.

## Topic evidence

The day's shared front-page lead is the deadly unrest in Indonesia's Papua highlands. Police reported at least 62 people killed since Tuesday — 39 of them in Wamena — and more than 11,000 evacuated (11,111 displaced reported, 8,722 in Wamena alone), after an attack on a Papuan student residence in Kendari and a hoax that inflamed it. The story was carried as the lead by Reuters, Al Jazeera, Nikkei Asia, Channel NewsAsia, The Straits Times and Manila Times/AFP on 4–5 December 2026.

How the picture maps to the facts:

- Burning houses and thick smoke columns over the town — the arson and violence that swept the highland towns, Wamena hardest hit.
- The barricade of burning tyres in the main street — the street-level unrest and roadblocks of the clashes.
- The long stream of silhouetted residents carrying bundles away from town — the mass evacuation, more than eleven thousand people displaced.
- The green highland valley and misty mountains — the Papua highlands setting itself, the valley towns surrounded by steep green ranges.

The picture carries no text, no logos and no real-person likeness — the residents are distant silhouettes only.

## Rebuild rationale

This is a Path C rebuild. The earlier staging tree for this pool was sealed by system security checks, and its pre-opening build also failed the in-window/revision transcript gates. This tree is entirely new: the image was regenerated on 2026-12-05 and every file here is authored in this fresh post-opening session.

## Entry facts

- File: entry.jpg
- Format: JPEG
- Dimensions: 1024×683 pixels
- Size: 222,868 bytes
- sha256: 7dd740ee76c6ed6da96171de686c35dba0c7104d3842bd8c749c00aabdbb1828
