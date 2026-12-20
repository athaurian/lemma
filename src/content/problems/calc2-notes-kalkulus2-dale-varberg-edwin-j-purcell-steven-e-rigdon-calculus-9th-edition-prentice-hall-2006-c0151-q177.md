---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q177
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.1
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps31
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q177.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 163 / book p. 154)
has_diagram: false
---

## Problem

Identify the critical points and find the maximum value and minimum value on the given interval:
$$a(x) = |x-1|; \qquad I = [0,3]$$

## Hint

$|x-1|$ has a corner at $x = 1$, where the derivative does not exist.

## Solution

$$
a(x) = |x-1| =
\begin{cases}
1-x, & x \le 1,\\
x-1, & x \ge 1,
\end{cases}
\qquad
a'(x) =
\begin{cases}
-1, & x < 1,\\
1, & x > 1.
\end{cases}
$$

The derivative is never zero, and it fails to exist at the singular point $x = 1$. Values:

$$a(0) = 1, \qquad a(1) = 0, \qquad a(3) = 2.$$

$$\boxed{\text{Maximum } 2 \text{ at } x = 3; \quad \text{minimum } 0 \text{ at } x = 1}$$

Critical point: $x = 1$ (singular).
