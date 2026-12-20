---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q207
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 13
question_label: '13'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q207.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Use the Concavity Theorem to determine where the given function is concave up and where it is concave down. Also find all inflection points.

$$T(t) = 3t^3 - 18t$$

## Hint

The second derivative is linear, so it changes sign exactly once.

## Solution

Differentiate twice:

$$T'(t) = 9t^2 - 18, \qquad T''(t) = 18t.$$

- $T''(t) < 0$ for $t < 0$: concave down on $(-\infty, 0)$.
- $T''(t) > 0$ for $t > 0$: concave up on $(0, \infty)$.

The concavity changes at $t = 0$, and $T(0) = 0$, so $(0, 0)$ is an inflection point.
