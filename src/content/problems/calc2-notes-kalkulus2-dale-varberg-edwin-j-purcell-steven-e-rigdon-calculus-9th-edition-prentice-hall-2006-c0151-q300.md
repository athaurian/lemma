---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q300
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 4
question_label: '4'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q300.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 183 / book p. 174)
has_diagram: false
---

## Problem

Find two numbers whose product is $-12$ and the sum of whose squares is a minimum.

## Hint

Write the numbers as $x$ and $-12/x$, then minimize $x^{2} + 144/x^{2}$.

## Solution

Let $xy = -12$, so $y = -12/x$ with $x \ne 0$. The sum of squares is

$$S(x) = x^{2} + \frac{144}{x^{2}}, \qquad S'(x) = 2x - \frac{288}{x^{3}}.$$

$S'(x) = 0$ gives $x^{4} = 144$, so $x = \pm 2\sqrt{3}$. Since $S(x) \to \infty$ as $x \to 0$ or $|x| \to \infty$, this is the minimum. The corresponding $y$ is $\mp 2\sqrt{3}$, and

$$S = 12 + 12 = 24.$$

The two numbers are $2\sqrt{3}$ and $-2\sqrt{3}$ (in either order).
