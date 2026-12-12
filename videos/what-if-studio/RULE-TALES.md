# Rule Tales: story-script style for TikTok retention

Reverse-engineered from four scripts on @someones_mystery: "Am I pretty?" (3.8M views), "KRAMPUS" (180k), "The HUAPI" and "FAIRIES are EVIL". All four were transcribed with speaker detection.
This is a **new, separate format**. It shares nothing with Grimfolk: no documentary narration, no "Part N", no "so what was it?" theories, no closing CTA, no folksy narrator.
Use the account's *method* only. Their stories, characters and wording are theirs; every Rule Tale is written from scratch.

## The one idea
**Every legend hides a rule.** "Say she's average." "Look who holds the chain." "Never take the iron scissors off the cradle."
Build the whole video on that one rule:
1. state the rule;
2. someone breaks it;
3. the monster comes;
4. the rule (or its reverse) saves them;
5. something is still wrong.

The viewer stays because they learn the rule in the first 5 seconds and want to see what it costs to break it.

## Beat sheet (80–100 s, 150–230 words)
| Time | Beat | What it does | Reference example (theirs) |
|---|---|---|---|
| 0–2 s | **The hook line.** Either the monster's catchphrase, or a myth-buster ("Fairies were never cute."), or a rule spoken straight to the viewer ("If… tonight, look…") | Starts in the middle of the danger; no title, no name, no date | "Am I pretty?" |
| 2–8 s | **Name + rule + price.** The creature's name once, the rule as an order, then what happens if you break it | Hands the viewer the rule; the "game" begins | "Don't say yes. Don't say no." |
| 8–20 s | **The hero and the crack.** A named child (or a tired adult), a family, one sympathetic reason to break the rule | Gives the viewer someone to fear for | "She took the scissors down just to cut one thread." |
| 20–45 s | **The approach.** Short sensory beats; things moving by themselves; "nobody touched it"; the monster's line returns | Builds dread through repetition and small changes | "The cradle rocked. Nobody touched it." |
| 45–60 s | **The real fact.** One true, checkable line with a year or a place, dropped mid-chase without slowing down | Makes it feel real; "wait, this is real?" drives comments | "In 1979, police in Japan patrolled…" |
| 60–80 s | **The counter-rule.** The rule turns into the weapon, or a wise elder's second rule is used. A countdown or a test raises the stakes | Pays off the setup the viewer has been holding | "Cold iron keeps them out. Red-hot iron drives them out." |
| last 5–10 s | **The cost + the echo.** Saved, but something is off. The last line repeats the hook, or leaves one quiet impossible detail | Open loop: the video restarts in their head (and on screen) | "Some nights her baby hums a tune nobody ever taught it." |

## Sentence rules
- **Short.** Narration sentences of 3–10 words; fragments are fine ("Bitter. Grey."). One idea per sentence, so each one gets its own shot.
- **Show, don't explain.** No "legend says", "according to", "historians believe". The one fact line is the only place for history.
- **Concrete nouns:** scissors, chain, candy, eggshells, wormwood. Name the object that matters and bring it back.
- **Repetition is structure.** The monster's line appears 3–4 times (hook, approach, climax, last line) and changes meaning each time.
- **A ticking device in the climax:** a count ("One… two… three…"), a test, a choice between two words, a door that holds or doesn't.
- **Dialogue makes up 25–40% of the words.** Each character line is at most 10 words. Kids plead, parents dismiss ("There's nobody there. Bed."), elders give rules in the imperative, and the monster is sweet and polite.
- **Pace:** about 2 words a second, with real pauses (ellipses and line breaks). Silence is a retention tool here; don't fill it.
- **No closing call to action.** The loop line *is* the ending; let the replay happen.

## Hook formulas (pick one, rotate)
1. **The monster's question or catchphrase:** "Wormwood… or parsley?"
2. **A myth-buster:** "[Cute thing] were never [cute]."
3. **A rule aimed at the viewer:** "If [thing] ever [happens] tonight, [do / don't do this]."
4. **A strange habit:** "She [does something impossible] every night."

## Titles and captions (TikTok)
- **The title is a warning or the monster's line, never just the name:** "Never say parsley…", "Don't answer her question", "If she asks you this…". CAPS on one word.
- 3–4 hashtags in total (always within our 5 max): `#folklore #animation #<creature> #<country>`.
- On-screen captions: 1–2 lines; colour only the rule word and the monster's word.

## Cast (ElevenLabs, `public/cast/grimfolk/cast.json`, eleven_v4)
| Script role | Voice |
|---|---|
| Narrator (about 60–70% of the words) | narrator `O5OJ4WmjSDdnCunwrKvt` |
| Female creature | creature `yUGtb7tpG2lZYJYmqDfI` |
| Male creature | beast `JLGGZEhjX22XrxGSPov6` |
| Heroine / hero (the kids) | `4aS0gSKORoNwCqRcd2V7` / `Kktg6kNTFhJnqcGuqoyG` |
| Wise elder (gives the rules) | grandmother `P8sUNwV5abylDy2hYc7a` |
| Parents (don't believe) | mother `FMynkFcQ3CfmnRdrfn85`, father `kEG9hSoJ1oSTqmJlOeSR` |
In `episode.json`, each script line gets `"who"`; render it with `cast_voice.py`.

## Self-check before recording
- [ ] Is the rule clear by second 8?
- [ ] Is there a sympathetic reason to break it?
- [ ] Does the monster's line come back at least 3 times?
- [ ] Is there exactly one true fact (hedged if disputed), in the middle?
- [ ] Is the rescue built from the rule set up earlier (no new magic at the end)?
- [ ] Does the last line loop to the first, or leave one impossible detail?
- [ ] Is every sentence one shot (≤ 10 words), with 150–230 words in total?

## Worked example (original): "Wormwood or parsley?" (Slavic rusalka)
Folklore basis: in Russian and Ukrainian tradition, rusalki haunt rivers during Rusalka Week in early summer. A rusalka asks "Wormwood or parsley?". Answer "wormwood" and she flees; answer "parsley" and she tickles you to death. Villagers carried wormwood and kept out of the water that week.

```
[creature] Wormwood… or parsley?
[narrator] If a pale girl in the river ever asks you that, say wormwood. Never parsley.
[narrator] They call her the rusalka.
[grandma]  This week, nobody swims. Keep this in your pocket, Mila. Always.
[narrator] A bunch of wormwood. Bitter. Grey. It smelled awful.
[narrator] So on the hottest day of June, Mila threw it in the grass. Just for one swim.
[boy]      Mila, come on! The water's warm!
[narrator] Her brother Petya was already in. The water was warm. Too warm.
[narrator] Then the laughing started. Under the water.
[creature] Wormwood… or parsley?
[boy]      Parsley?
[creature] Oh… my darling.
[narrator] Cold, wet hands. They tickled him. He couldn't stop laughing. He couldn't breathe.
[narrator] In old Slavic villages, during Rusalka Week, children were kept away from rivers. A laugh in the water meant someone was drowning.
[narrator] Mila ran. Grass. Nettles. The bitter grey smell.
[girl]     Wormwood! I have wormwood!
[narrator] She threw it in the river. The rusalka shrieked… and sank like a stone.
[narrator] Petya came up coughing. Alive.
[narrator] That night, Mila hung wormwood over every window.
[narrator] But Petya still laughs in his sleep.
[creature] Wormwood… or parsley?
```
About 165 words, roughly 85 s at this pace. Title: "Never say PARSLEY…". Hashtags: `#folklore #animation #rusalka #slavicfolklore`.
