# The World in One Day — 6 December 2026

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/YunsVoid/makefun-news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/YunsVoid/makefun-news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

A newspaper front page summing up the world's news of **Sunday, 6 December 2026** in one image — 40 stories, from the Strait of Hormuz to Fujian, Fort Hood to Riyadh, with a small world map marking where the day's big stories happened and a by-the-numbers strip. `draw.py` (Pillow) draws the 1024×1024 page; `main.ts` (Node 22, stdlib only) validates the PNG — signature, IHDR CRC, a full chunk walk with every chunk's CRC, an IDAT chunk and a trailing IEND — and copies it byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.png`. No network, no clock, no randomness — two runs write identical bytes.

## The stories

**Lead:** Trump invokes Reagan at the Reagan Library to defend his Iran war and tariffs, warns Iran the US can "finish them off whenever we want", and asks Congress for a $1.5 trillion defence boost. *(Associated Press)*

**Second tier:**
1. **Middle East** — F-16 down over the Strait of Hormuz; a US drone boat rescues the pilot; Washington probes friendly fire. *(Associated Press / Wall Street Journal)*
2. **Middle East** — Saudi-led coalition hits back as Houthis threaten Riyadh; a missile bound for Riyadh is downed. *(Associated Press)*
3. **USA** — Fort Hood gunman Nidal Hasan executed by firing squad, the first US military execution since 1961. *(Associated Press / BBC)*
4. **Asia** — Tunnel truck fire kills 26 in Fujian, China's deadliest tunnel blaze in years. *(Xinhua / Associated Press)*
5. **Asia** — Reko Diq mine attack: 8 hostages killed, including an Australian and two South Africans; all seven gunmen die. *(Associated Press / South China Morning Post)*
6. **Russia** — UK spy chief: more than 600,000 Russian troops killed in Ukraine. *(Associated Press)*
7. **Tech** — Nvidia delays its quarterly filing over control lapses; Nasdaq falls 2.4% on AI worries. *(Agence France-Presse / Reuters)*

**Also today:** Democrats seek Iran-war curbs in shutdown talks · ICE agent shoots a man in Texas · Mangione seeks a 25-year cap · Kennedy Center ruling · US flu surge · TSMC breaks ground on a fifth Arizona fab · Guterres on reopening Hormuz · Gaza tent-camp floods · Eisenkot nears forming a government · Putin to skip the Florida G20 · Merz "deeply ashamed" of rising antisemitism · Europe hardens cyber defences · Vatican abuse report · corgis in Christmas jumpers honour the late Queen · Russia strikes Ukraine again · China's satellite missile-intercept test · Japan's household aid plan · Seoul's record December rain · "China" hackers used AI to breach US agencies · Kim back in North Korea · Taiwan premier's 11th refusal to countersign · Guinea-Bissau vote put off to 2028 · Lula "very happy" at Trump and Netanyahu defeats · Discord livestreams resume in Brazil · Philippines VP verdict set for 17 December · Duterte "ran Davao police", witness tells the ICC · US jobs miss in November · Wall Street slides Friday · India expands Parliament · AI flaws found in internet cryptography · China's biggest air exercise · Syed Mushtaq Ali Trophy final in Nagpur, NFL Week 13 kicks off.

Entry for [news-image-20261206](https://make.fun/bounty/news-image-20261206) on make.fun.
