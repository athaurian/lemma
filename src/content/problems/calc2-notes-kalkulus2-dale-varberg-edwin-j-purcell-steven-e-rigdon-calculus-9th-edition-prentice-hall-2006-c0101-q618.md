---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q618
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q618.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

Find a formula for

$$D_x^n(a_{n-1}x^{n-1} + \cdots + a_1x + a_0)$$

## Hint

Every term has degree at most $n - 1$. What happens to $x^k$ after more than $k$ differentiations?

## Solution

By linearity it is enough to differentiate one term $a_kx^k$ with $k \le n - 1$ exactly $n$ times.

For $k < n$, first differentiate $k$ times. Since $D_x^k(x^k) = k!$ is a constant,

$$D_x^n(x^k) = D_x^{n-k}(k!) = 0$$

because $n - k \ge 1$. Every term of the polynomial has degree $k \le n - 1 < n$, so every term vanishes:

$$D_x^n(a_{n-1}x^{n-1} + \cdots + a_1x + a_0) = 0$$
