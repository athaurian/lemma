---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q312
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q312.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

Solve Problem 14 assuming that the area of each pen is 900 square feet. Study the solution to this problem and to Problem 14 and make a conjecture about the ratio of $x/y$ in all problems of this type. Try to prove your conjecture.

## Hint

The fence function $6x + 4y$ is minimized when its two terms are equal, that is when $6x = 4y$.

## Solution

With each pen of area $900$, $xy = 900$ and the fence is $F = 6x + 4y$:

$$F(x) = 6x + \frac{3600}{x}, \qquad F'(x) = 6 - \frac{3600}{x^{2}} = 0 \implies x^{2} = 600.$$

So $x = 10\sqrt{6}$ and $y = \frac{900}{10\sqrt{6}} = 15\sqrt{6}$, giving

$$\boxed{x = 10\sqrt{6} \approx 24.49\ \text{ft}, \qquad y = 15\sqrt{6} \approx 36.74\ \text{ft}}.$$

Conjecture: for three adjoining pens the ratio $\frac{x}{y}$ is always $\frac{2}{3}$, independent of the area. Indeed, with $xy = A$ and $F = 6x + 4y$,

$$F'(x) = 6 - \frac{4A}{x^{2}} = 0 \implies x^{2} = \frac{2A}{3},$$

and then

$$\frac{x}{y} = \frac{x^{2}}{A} = \frac{2}{3}.$$

Equivalently, at the optimum $6x = 4y$, so the two contributions to the fence are equal. (For the two pens of Problem 13 the analogous ratio is $\frac{x}{y} = \frac{3}{4}$.)
