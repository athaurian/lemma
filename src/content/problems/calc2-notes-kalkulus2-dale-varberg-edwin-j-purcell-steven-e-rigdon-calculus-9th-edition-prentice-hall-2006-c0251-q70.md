---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q70"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 42
question_label: "4.4 Exercise 42"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q70.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-58, use the Substitution Rule for Definite Integrals to evaluate each definite integral.

$$\int_1^3 \frac{x^2 + 1}{\sqrt{x^3 + 3x}}\,dx$$

## Hint

Set $u = x^3 + 3x$, so $du = 3(x^2 + 1)\,dx$. The limits become $u = 4$ and $u = 36$.

## Solution

Let $u = x^3+3x$, $du = 3(x^2+1)\,dx$. When $x = 1$, $u = 4$, and when $x = 3$, $u = 36$:
$$\int_1^3 \frac{x^2+1}{\sqrt{x^3+3x}}\,dx = \frac13\int_4^{36} u^{-1/2}\,du = \frac13\left[2u^{1/2}\right]_4^{36} = \frac23(6 - 2) = \boxed{\frac83}.$$
