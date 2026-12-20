---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q347
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 51
question_label: '51'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q347.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 186 / book p. 177)
has_diagram: false
---

## Problem

One end of a 27-foot ladder rests on the ground and the other end rests on the top of an 8-foot wall. As the bottom end is pushed along the ground toward the wall, the top end extends beyond the wall. Find the maximum horizontal overhang of the top end.

## Hint

If the foot is $d$ feet from the wall, the ladder meets the wall top at height 8 and the part beyond the wall is $27 - \sqrt{d^{2} + 64}$ long, tilted at the ladder's angle.

## Solution

Let the foot of the ladder be $d$ feet from the wall. The distance along the ladder from the foot to the top of the 8-foot wall is $\sqrt{d^{2} + 64}$, so the part beyond the wall has length $27 - \sqrt{d^{2} + 64}$. Its horizontal projection is that length times $\frac{d}{\sqrt{d^{2} + 64}}$, so the horizontal overhang is

$$H(d) = \frac{27d}{\sqrt{d^{2} + 64}} - d, \qquad d > 0.$$

$$H'(d) = \frac{27\cdot 64}{(d^{2} + 64)^{3/2}} - 1 = 0 \implies (d^{2} + 64)^{3/2} = 1728 = 12^{3} \implies d^{2} + 64 = 144 \implies d = 4\sqrt{5}.$$

Since $H \to 0$ as $d \to 0$ or $d \to \infty$, this is the maximum:

$$\boxed{H = \frac{27\cdot 4\sqrt{5}}{12} - 4\sqrt{5} = 5\sqrt{5} \approx 11.18\ \text{ft}}.$$
