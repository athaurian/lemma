---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q232
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 38
question_label: '38'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 170 / book p. 161)
has_diagram: false
---

## Problem

Suppose that $f$ is a function whose derivative is

$$f'(x) = \frac{x^2 - x + 1}{x^2 + 1}.$$

Use Problem 37 to prove that $f$ is increasing everywhere.

## Hint

Show both the numerator and the denominator are always positive, then invoke Problem 37.

## Solution

The denominator is positive: $x^2 + 1 > 0$ for all $x$.

For the numerator, complete the square:

$$x^2 - x + 1 = \left(x - \tfrac{1}{2}\right)^2 + \tfrac{3}{4} > 0.$$

Hence $f'(x) > 0$ for every $x$, and in particular $f'(x) \neq 0$ everywhere. Since $f'$ is a quotient of polynomials, it is continuous on $\mathbb{R}$, so Problem 37 applies and $f$ is increasing on $\mathbb{R}$ (or, directly, the Monotonicity Theorem gives the same conclusion). $\blacksquare$
