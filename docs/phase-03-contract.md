# Phase 03 contract: birds and intro

After this phase, the birds move in every section and the intro plays on the first visit.

## Owners

| Part | Owner |
| --- | --- |
| Loading the birds, `birds.ts` | Saagiththika |
| Intro, `Intro.astro` and `intro.ts` | Saagiththika |
| Speed on phones | Saagiththika |
| Final phone and tablet layout | Pavithira |
| Page title, description, icon and sharing picture | Pavithira |

## Agreed rules

- Text shows first. The birds load after the page.
- If 3D is not available, the still bird stays and the page looks finished.
- With reduced motion turned on, the birds and the intro do not play.
- Birds never cover text, menus or buttons.
- The intro lasts 4 seconds, can be skipped and shows on the first visit only.
- Tapping a contact button makes the birds lift the weight.

## Shared names

| Name | Set by | Used by |
| --- | --- | --- |
| `data-scene` on each canvas | Section owner | Saagiththika, to choose the scene |
| `birds-on` class on the page | Saagiththika | Pavithira, to hide the still bird in CSS |
| `window.Flight.lift.filled` | Contact button | The weight animation |

## Speed targets

- The main text shows within 2.5 seconds on a 4G phone
- Nothing jumps while the page loads
- Scrolling is smooth on a normal Android phone

## Depends on

| Work | Waits for |
| --- | --- |
| Birds in every section | All Phase 02 sections merged |
| Intro | Birds working in the hero |
| Final phone and tablet layout | Birds and intro merged |
| Optional flock that follows scrolling | Speed targets met |

## Done when

- [ ] Every scene shows in the right section
- [ ] The intro plays once, can be skipped and does not repeat
- [ ] The page works with 3D off and with reduced motion on
- [ ] The speed targets are met on a real Android phone
