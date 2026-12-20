---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q85"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 57
question_label: "4.4 Exercise 57"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q85.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-58, use the Substitution Rule for Definite Integrals to evaluate each definite integral.

$$\int_0^1 x\cos^3(x^2)\sin(x^2)\,dx$$

## Hint

Set $u = x^2$, $du = 2x\,dx$. The limits become $u = 0$ and $u = 1$.

## Solution

Let $u = x^2$, $du = 2x\,dx$. When $x = 0$, $u = 0$, and when $x = 1$, $u = 1$:
$$\int_0^1 x\cos^3(x^2)\sin(x^2)\,dx = \frac12\int_0^1 \cos^3 u\sin u\,du = \frac12\left[-\frac{\cos^4 u}{4}\right]_0^1 = \boxed{\frac{1 - \cos^4 1}{8}}.$$
