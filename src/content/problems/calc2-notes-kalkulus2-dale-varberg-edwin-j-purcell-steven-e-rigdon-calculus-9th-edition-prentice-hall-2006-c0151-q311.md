---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q311
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q311.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 183 / book p. 174)
has_diagram: false
---

## Problem

Suppose that the outer boundary of the pens in Problem 14 requires heavy fence that costs 3 dollars per foot, but that the two internal partitions require fence costing only 2 dollars per foot. What dimensions $x$ and $y$ will produce the least expensive cost for the pens?

## Hint

The outer boundary of the three-pen block is $6x + 2y$, and the two internal partitions total $2y$.

## Solution

As in Problem 14, each pen is $x$ wide and $y$ long with $xy = 300$. The outer boundary of the block has perimeter $6x + 2y$, costing 3 dollars per foot, and the two internal partitions have total length $2y$, costing 2 dollars per foot:

$$C = 3(6x + 2y) + 2(2y) = 18x + 10y.$$

With $y = \frac{300}{x}$,

$$C(x) = 18x + \frac{3000}{x}, \qquad C'(x) = 18 - \frac{3000}{x^{2}} = 0 \implies x^{2} = \frac{500}{3}.$$

So $x = \frac{10\sqrt{15}}{3}$ and $y = \frac{300 \cdot 3}{10\sqrt{15}} = 6\sqrt{15}$. Since $C''(x) = \frac{6000}{x^{3}} > 0$, this is a minimum, with

$$\boxed{x = \frac{10\sqrt{15}}{3} \approx 12.91\ \text{ft}, \qquad y = 6\sqrt{15} \approx 23.24\ \text{ft}},$$

and minimum cost $C = 120\sqrt{15} \approx 464.76$ dollars.
