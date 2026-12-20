---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q64"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 36
question_label: "4.4 Exercise 36"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q64.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-58, use the Substitution Rule for Definite Integrals to evaluate each definite integral.

$$\int_{-1}^0 \sqrt[3]{x^3 + 1}(3x^2)\,dx$$

## Hint

Set $u = x^3 + 1$, $du = 3x^2\,dx$. The limits become $u = 0$ and $u = 1$.

## Solution

Let $u = x^3+1$, $du = 3x^2\,dx$. When $x = -1$, $u = 0$, and when $x = 0$, $u = 1$:
$$\int_{-1}^0 (x^3+1)^{1/3}(3x^2)\,dx = \int_0^1 u^{1/3}\,du = \left[\frac34 u^{4/3}\right]_0^1 = \boxed{\frac34}.$$
