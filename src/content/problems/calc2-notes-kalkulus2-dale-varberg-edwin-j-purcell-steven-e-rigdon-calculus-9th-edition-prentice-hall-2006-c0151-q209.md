---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q209
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q209.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Use the Concavity Theorem to determine where the given function is concave up and where it is concave down. Also find all inflection points.

$$q(x) = x^4 - 6x^3 - 24x^2 + 3x + 1$$

## Hint

Factor the second derivative; it is quadratic here.

## Solution

Differentiate twice:

$$q'(x) = 4x^3 - 18x^2 - 48x + 3, \qquad q''(x) = 12x^2 - 36x - 48 = 12(x^2 - 3x - 4) = 12(x - 4)(x + 1).$$

The sign chart of the product $12(x - 4)(x + 1)$ gives:

- Concave up on $(-\infty, -1) \cup (4, \infty)$.
- Concave down on $(-1, 4)$.

The concavity changes at $x = -1$ and $x = 4$:

$$q(-1) = 1 + 6 - 24 - 3 + 1 = -19, \qquad q(4) = 256 - 384 - 384 + 12 + 1 = -499.$$

The inflection points are $(-1, -19)$ and $(4, -499)$.
