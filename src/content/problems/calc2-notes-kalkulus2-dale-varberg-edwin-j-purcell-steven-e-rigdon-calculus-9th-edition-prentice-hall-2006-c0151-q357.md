---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q357
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 61
question_label: '61'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q357.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 186 / book p. 177)
has_diagram: false
---

## Problem

A price function, $p$, is defined by

$$p(x) = 20 + 4x - \frac{x^{2}}{3}$$

where $x \ge 0$ is the number of units.

(a) Find the total revenue function and the marginal revenue function.

(b) On what interval is the total revenue increasing?

(c) For what number $x$ is the marginal revenue a maximum?

## Hint

The revenue is $R(x) = x\,p(x)$ and the marginal revenue is $R'(x)$.

## Solution

(a)

$$R(x) = x\,p(x) = 20x + 4x^{2} - \frac{x^{3}}{3},$$

$$\boxed{R(x) = 20x + 4x^{2} - \frac{x^{3}}{3}, \qquad R'(x) = 20 + 8x - x^{2}}.$$

(b)

$$R'(x) = 20 + 8x - x^{2} = -(x - 10)(x + 2),$$

which is positive for $0 \le x < 10$. So

$$\boxed{\text{the revenue increases on } [0, 10)}.$$

(c) The marginal revenue is maximized where $R''(x) = 8 - 2x = 0$, so $x = 4$, and

$$\boxed{R'(4) = 20 + 32 - 16 = 36}$$

is the maximum marginal revenue.
