---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q315
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q315.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

A small island is 2 miles from the nearest point $P$ on the straight shoreline of a large lake. If a woman on the island can row a boat 3 miles per hour and can walk 4 miles per hour, where should the boat be landed in order to arrive at a town 10 miles down the shore from $P$ in the least time?

## Hint

If she lands $x$ miles down the shore from $P$, the rowing distance is $\sqrt{4 + x^{2}}$ and the walking distance is $10 - x$.

## Solution

Land the boat at a point $x$ miles down the shore from $P$, $0 \le x \le 10$. The rowing distance is $\sqrt{4 + x^{2}}$ (the island is 2 miles offshore) and the walking distance is $10 - x$. The total time is

$$T(x) = \frac{\sqrt{4 + x^{2}}}{3} + \frac{10 - x}{4}.$$

$$T'(x) = \frac{x}{3\sqrt{4 + x^{2}}} - \frac{1}{4} = 0 \implies 4x = 3\sqrt{4 + x^{2}} \implies 16x^{2} = 36 + 9x^{2} \implies x = \frac{6}{\sqrt{7}}.$$

(At $x = 0$, $T = \frac{19}{6} \approx 3.17$ hours, and at $x = 10$, $T = \frac{\sqrt{104}}{3} \approx 3.40$ hours, while $T\left(\frac{6}{\sqrt{7}}\right) = \frac{5}{2} + \frac{\sqrt{7}}{6} \approx 2.94$ hours, so this is the minimum.) She should land

$$\boxed{x = \frac{6}{\sqrt{7}} \approx 2.27\ \text{miles down the shore from } P}.$$
