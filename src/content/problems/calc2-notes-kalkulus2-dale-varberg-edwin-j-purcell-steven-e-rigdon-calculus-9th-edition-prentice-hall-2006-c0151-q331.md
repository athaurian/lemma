---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q331
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 35
question_label: '35'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q331.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

A rectangle has two corners on the $x$-axis and the other two on the parabola $y = 12 - x^{2}$, with $y \ge 0$ (Figure 24). What are the dimensions of the rectangle of this type with maximum area?

## Hint

The corners on the $x$-axis are $(\pm x, 0)$ and those on the parabola are $(\pm x, 12 - x^{2})$.

## Solution

By symmetry (Figure 24), the rectangle has width $2x$ and height $12 - x^{2}$, where $0 \le x \le 2\sqrt{3}$. Its area is

$$A(x) = 2x(12 - x^{2}) = 24x - 2x^{3}.$$

$$A'(x) = 24 - 6x^{2} = 0 \implies x = 2.$$

Since $A(0) = A(2\sqrt{3}) = 0$ and $A(2) = 32$, this is the maximum. The dimensions are

$$\boxed{4 \text{ by } 8}$$

(width $2x = 4$, height $12 - x^{2} = 8$), with maximum area 32.
