---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q335
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 39
question_label: '39'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q335.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

Of all rectangles with a given diagonal, find the one with the maximum area.

## Hint

If the diagonal is $d$ and one side is $x$, the other side is $\sqrt{d^{2} - x^{2}}$.

## Solution

Let the diagonal be $d$ and one side $x$, so the other side is $\sqrt{d^{2} - x^{2}}$ and

$$A(x) = x\sqrt{d^{2} - x^{2}}, \qquad 0 < x < d.$$

Maximizing $A^{2} = x^{2}(d^{2} - x^{2})$:

$$2xd^{2} - 4x^{3} = 0 \implies x = \frac{d}{\sqrt{2}}.$$

Then both sides equal $\frac{d}{\sqrt{2}}$, so the rectangle is a

$$\boxed{\text{square with side } \frac{d}{\sqrt{2}}},$$

with maximum area $\frac{d^{2}}{2}$.
