---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q61"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 33
question_label: "4.4 Exercise 33"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q61.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-34, use the method of substitution to find each of the following indefinite integrals.

$$\int x^2\sin(x^3 + 5)\cos^9(x^3 + 5)\,dx$$

## Hint

Set $u = \cos(x^3 + 5)$, so $du = -3x^2\sin(x^3+5)\,dx$.

## Solution

Let $u = \cos(x^3+5)$. Then $du = -3x^2\sin(x^3+5)\,dx$, so
$$\int x^2\sin(x^3+5)\cos^9(x^3+5)\,dx = -\frac13\int u^9\,du = -\frac13\cdot\frac{u^{10}}{10} + C = \boxed{-\frac1{30}\cos^{10}(x^3+5) + C}.$$
