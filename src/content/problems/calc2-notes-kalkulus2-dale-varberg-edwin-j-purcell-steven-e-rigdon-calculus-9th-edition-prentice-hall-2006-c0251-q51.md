---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q51"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 23
question_label: "4.4 Exercise 23"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q51.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-34, use the method of substitution to find each of the following indefinite integrals.

$$\int x(x^2 + 3)^{-12/7}\,dx$$

## Hint

Set $u = x^2 + 3$, so $du = 2x\,dx$.

## Solution

Let $u = x^2 + 3$, $du = 2x\,dx$:
$$\int x(x^2+3)^{-12/7}\,dx = \frac12 \int u^{-12/7}\,du = \frac12 \cdot \left(-\frac75\right) u^{-5/7} + C = \boxed{-\frac{7}{10}(x^2+3)^{-5/7} + C}.$$
