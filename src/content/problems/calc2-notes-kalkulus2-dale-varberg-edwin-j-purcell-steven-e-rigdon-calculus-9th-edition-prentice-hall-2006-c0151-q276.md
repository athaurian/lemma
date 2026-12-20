---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q276
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 25
question_label: '25'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q276.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find, if possible, the (global) maximum and minimum values of the given function on the indicated interval.

$$F(x) = 6\sqrt{x} - 4x \text{ on } [0, 4]$$

## Hint

$F'(x) = \frac{3}{\sqrt{x}} - 4$; remember to compare the endpoint values.

## Solution

$$F'(x) = \frac{3}{\sqrt{x}} - 4.$$

$F'(x) = 0$ when $\sqrt{x} = \tfrac{3}{4}$, i.e. $x = \tfrac{9}{16}$. Sign: $F' > 0$ on $(0, \tfrac{9}{16})$ and $F' < 0$ on $(\tfrac{9}{16}, 4]$.

Values:

$$F(0) = 0, \qquad F\left(\frac{9}{16}\right) = 6\cdot\frac{3}{4} - 4\cdot\frac{9}{16} = \frac{9}{2} - \frac{9}{4} = \frac{9}{4}, \qquad F(4) = 12 - 16 = -4.$$

Hence the global maximum is

$$\boxed{\frac{9}{4} \text{ at } x = \frac{9}{16}}$$

and the global minimum is

$$\boxed{-4 \text{ at } x = 4}.$$
