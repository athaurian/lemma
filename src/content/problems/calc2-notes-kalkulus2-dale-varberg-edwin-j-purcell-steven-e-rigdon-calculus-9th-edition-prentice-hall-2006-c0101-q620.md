---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q620
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q620.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

Find a formula for $D_x^n(1/x)$.

## Hint

Write $1/x = x^{-1}$ and compute the first few derivatives to spot the pattern with $(-1)^n$ and $n!$.

## Solution

Write $1/x = x^{-1}$. Then

$$D_x(x^{-1}) = -x^{-2}, \quad D_x^2(x^{-1}) = 2x^{-3}, \quad D_x^3(x^{-1}) = -6x^{-4}$$

The pattern is

$$D_x^n(x^{-1}) = (-1)^n n!\,x^{-(n+1)} = \dfrac{(-1)^n n!}{x^{n+1}}$$

Prove this by induction. The case $n = 1$ is $-x^{-2}$. If $D_x^n(x^{-1}) = (-1)^n n!x^{-(n+1)}$, then

$$D_x^{n+1}(x^{-1}) = (-1)^n n! \cdot (-(n+1))x^{-(n+2)} = (-1)^{n+1}(n+1)!\,x^{-(n+2)}$$

which is the formula for $n + 1$. For example, $D_x^4(1/x) = 24/x^5$.
