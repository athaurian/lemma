---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q211
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 17
question_label: '17'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q211.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Use the Concavity Theorem to determine where the given function is concave up and where it is concave down. Also find all inflection points.

$$F(x) = 2x^2 + \cos^2 x$$

## Hint

The second derivative contains $\cos 2x$; use the fact that a cosine is at most $1$.

## Solution

Differentiate:

$$F'(x) = 4x - 2\cos x \sin x = 4x - \sin 2x,$$

$$F''(x) = 4 - 2\cos 2x.$$

Since $\cos 2x \le 1$, we have $F''(x) \ge 4 - 2 = 2 > 0$ for all $x$. Hence $F$ is concave up on $(-\infty, \infty)$, concave down nowhere, and has no inflection points.
