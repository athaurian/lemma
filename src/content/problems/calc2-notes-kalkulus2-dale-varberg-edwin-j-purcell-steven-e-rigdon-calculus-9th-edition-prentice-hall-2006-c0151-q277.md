---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q277
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 26
question_label: '26'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q277.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find, if possible, the (global) maximum and minimum values of the given function on the indicated interval.

$$F(x) = 6\sqrt{x} - 4x \text{ on } [0, \infty)$$

## Hint

Same function as the previous problem but on an unbounded interval: what happens as $x \to \infty$?

## Solution

$$F'(x) = \frac{3}{\sqrt{x}} - 4,$$

so $F' = 0$ at $x = \tfrac{9}{16}$, with $F' > 0$ before and $F' < 0$ after.

$$F\left(\frac{9}{16}\right) = \frac{9}{4}, \qquad F(0) = 0, \qquad \lim_{x \to \infty} (6\sqrt{x} - 4x) = -\infty.$$

Hence the global maximum is

$$\boxed{\frac{9}{4} \text{ at } x = \frac{9}{16}}.$$

There is **no global minimum**, since $F(x) \to -\infty$ as $x \to \infty$.
