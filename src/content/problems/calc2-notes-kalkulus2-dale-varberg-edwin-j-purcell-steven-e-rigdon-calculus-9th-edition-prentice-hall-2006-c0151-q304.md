---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q304
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 8
question_label: '8'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 183 / book p. 174)
has_diagram: false
---

## Problem

Show that for a rectangle of given perimeter $K$ the one with maximum area is a square.

## Hint

With sides $x$ and $y$ and $2x + 2y = K$, maximize $A = xy$.

## Solution

Let the sides be $x$ and $y$, so $2x + 2y = K$ and $y = \frac{K}{2} - x$ with $0 < x < \frac{K}{2}$. The area is

$$A(x) = x\left(\frac{K}{2} - x\right) = \frac{K}{2}x - x^{2}.$$

Then

$$A'(x) = \frac{K}{2} - 2x = 0 \implies x = \frac{K}{4},$$

and $A''(x) = -2 < 0$, so this is the maximum. Since $y = \frac{K}{2} - \frac{K}{4} = \frac{K}{4} = x$, the rectangle of maximum area is a square with side $\frac{K}{4}$.
