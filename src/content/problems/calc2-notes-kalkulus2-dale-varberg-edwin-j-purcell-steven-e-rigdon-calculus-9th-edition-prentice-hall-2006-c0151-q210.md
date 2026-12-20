---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q210
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q210.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Use the Concavity Theorem to determine where the given function is concave up and where it is concave down. Also find all inflection points.

$$f(x) = x^4 + 8x^3 - 2$$

## Hint

Factor $12x^2 + 48x$ by pulling out $12x$.

## Solution

Differentiate twice:

$$f'(x) = 4x^3 + 24x^2, \qquad f''(x) = 12x^2 + 48x = 12x(x + 4).$$

Sign chart of $12x(x + 4)$:

- Concave up on $(-\infty, -4) \cup (0, \infty)$.
- Concave down on $(-4, 0)$.

The concavity changes at $x = -4$ and $x = 0$:

$$f(-4) = 256 - 512 - 2 = -258, \qquad f(0) = -2.$$

The inflection points are $(-4, -258)$ and $(0, -2)$.
