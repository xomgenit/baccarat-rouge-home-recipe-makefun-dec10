import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Rouge at Home — an original inspired-by blend, not the commercial formula.
Buy pre-diluted 10% materials from a perfumery supplier, plus perfumer's alcohol (95% ethanol) and a 10 ml spray bottle.
Concentrate, 36 drops (~1.8 ml), base to top: oakmoss absolute 10% 1, Atlas cedarwood 2, fir balsam absolute 10% 2, ethyl maltol 10% (sugar-cane sweetness) 4, ambroxan 10% 13, amberwood accord 6, ambergris accord 3, jasmine absolute 10% 3, saffron accord 10% 2. The saffron-amberwood-balsam spine carries the glow; keep saffron and oakmoss low so they season, not shout.
Stir in glass, rest 48 hours, then add 8.2 ml perfumer's alcohol (~18% concentrate, wearable strength). Cap, shake, macerate 3-4 weeks cool and dark, shaking daily the first week; chill and coffee-filter only if cloudy. It is settled when the saffron edge softens and sweet amber outlasts the jasmine.
Patch-test first. Wear 2 sprays on pulse points, do not rub. Store upright, cool and dark, away from heat.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
