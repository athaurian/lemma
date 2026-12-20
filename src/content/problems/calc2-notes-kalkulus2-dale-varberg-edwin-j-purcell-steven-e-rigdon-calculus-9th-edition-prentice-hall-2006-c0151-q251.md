---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q251
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 57
question_label: '57'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 171 / book p. 162)
has_diagram: false
---

## Problem

What are you able to deduce about the shape of a vase based on each of the following tables, which give measurements of the volume of the water as a function of the depth.

(a)

| Depth | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Volume | 4 | 8 | 11 | 14 | 20 | 28 |

(b)

| Depth | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Volume | 4 | 9 | 12 | 14 | 20 | 28 |

## Hint

The cross-sectional area at a given depth is approximately the rate at which volume grows with depth, $\Delta V/\Delta d$. Large increments mean the vase is wide there.

## Solution

The cross-sectional area of the vase at depth $d$ is $A(d) = \dfrac{dV}{dd}$. From the tables, the average area over each unit of depth is the volume increment:

**(a)** Increments: $8 - 4 = 4$, $11 - 8 = 3$, $14 - 11 = 3$, $20 - 14 = 6$, $28 - 20 = 8$. So

$$A \approx 4,\; 3,\; 3,\; 6,\; 8$$

as depth increases. The vase narrows from the rim down to a waist between depths 2 and 3, then widens steadily toward the bottom, which is the widest part. Shape: a modest neck in the upper half and a bulb below.

**(b)** Increments: $9 - 4 = 5$, $12 - 9 = 3$, $14 - 12 = 2$, $20 - 14 = 6$, $28 - 20 = 8$, so

$$A \approx 5,\; 3,\; 2,\; 6,\; 8.$$

Here the mouth is wider than in (a), the waist at depth 3 is narrower, and the bottom is again wide. Shape: a pronounced narrow waist in the middle, with a wide mouth at the top and a wide bulb at the bottom.

In both cases the volume is increasing with depth (no volume decreases), so the vase has no overhang where it would be narrower below than above along the same level, and the increments show exactly where it is wide or narrow.
