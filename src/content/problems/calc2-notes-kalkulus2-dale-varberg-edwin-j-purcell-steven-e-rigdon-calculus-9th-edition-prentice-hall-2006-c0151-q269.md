---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q269
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q269.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find the critical points and use the test of your choice to decide which critical points give a local maximum value and which give a local minimum value. What are these local maximum and minimum values?

$$f(x) = \frac{x^2}{\sqrt{x^2 + 4}}$$

## Hint

After simplifying, $f'(x) = \frac{x(x^2 + 8)}{(x^2 + 4)^{3/2}}$; only $x = 0$ is real among the zeros.

## Solution

$$f'(x) = \frac{2x\sqrt{x^2+4} - x^2\cdot\frac{x}{\sqrt{x^2+4}}}{x^2+4} = \frac{2x(x^2+4) - x^3}{(x^2+4)^{3/2}} = \frac{x(x^2 + 8)}{(x^2 + 4)^{3/2}}.$$

Since $x^2 + 8 > 0$ and the denominator is positive, the only real critical point is $x = 0$.

$f''(0) = \frac{32 - 4\cdot 0}{(0 + 4)^{5/2}} = \frac{32}{32} = 1 > 0$ (using $f''(x) = \frac{32 - 4x^2}{(x^2+4)^{5/2}}$), so $x = 0$ gives a local minimum, with value $f(0) = 0$.
