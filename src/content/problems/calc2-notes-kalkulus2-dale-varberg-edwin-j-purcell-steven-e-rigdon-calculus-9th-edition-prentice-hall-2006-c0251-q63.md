---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q63"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 35
question_label: "4.4 Exercise 35"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q63.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-58, use the Substitution Rule for Definite Integrals to evaluate each definite integral.

$$\int_0^1 (x^2 + 1)^{10}(2x)\,dx$$

## Hint

Set $u = x^2 + 1$, $du = 2x\,dx$. Then the limits become $u = 1$ and $u = 2$.

## Solution

Let $u = x^2+1$, $du = 2x\,dx$. When $x = 0$, $u = 1$, and when $x = 1$, $u = 2$:
$$\int_0^1 (x^2+1)^{10}(2x)\,dx = \int_1^2 u^{10}\,du = \left[\frac{u^{11}}{11}\right]_1^2 = \boxed{\frac{2047}{11}}.$$
