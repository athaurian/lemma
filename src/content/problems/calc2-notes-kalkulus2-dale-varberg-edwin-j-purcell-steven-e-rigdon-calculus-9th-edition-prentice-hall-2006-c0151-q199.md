---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q199
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 5
question_label: '5'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q199.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Use the Monotonicity Theorem to find where the given function is increasing and where it is decreasing.

$$G(x) = 2x^3 - 9x^2 + 12x$$

## Hint

Factor the derivative after differentiating the polynomial; the sign of a product of linear factors is read off a sign chart.

## Solution

Differentiate and factor:

$$G'(x) = 6x^2 - 18x + 12 = 6(x^2 - 3x + 2) = 6(x - 1)(x - 2).$$

The critical points are $x = 1$ and $x = 2$. Checking one point in each interval: $G'(0) = 12 > 0$ on $(-\infty, 1)$, $G'(\tfrac{3}{2}) = -\tfrac{3}{2} < 0$ on $(1, 2)$, and $G'(3) = 12 > 0$ on $(2, \infty)$.

Therefore $G$ is increasing on $(-\infty, 1] \cup [2, \infty)$ and decreasing on $[1, 2]$.
