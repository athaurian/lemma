---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q920"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 20
question_label: "8.3 Exercise 20"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q920.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-24, evaluate each improper integral or show that it diverges.

$$\int_{-\infty}^{\infty} \frac{x}{e^{2|x|}}\,dx$$

## Hint

Split at $0$. The integrand is odd, so check that each half converges before concluding the total is $0$.

## Solution

Write $g(x) = x e^{-2|x|}$. It is odd, and on $[0,\infty)$

$$\int_0^{\infty} x e^{-2x}\,dx = \left[-\frac{x}{2}e^{-2x} - \frac{1}{4}e^{-2x}\right]_0^{\infty} = \frac{1}{4},$$

which is finite. By symmetry both halves converge, so

$$\int_{-\infty}^{\infty} \frac{x}{e^{2|x|}}\,dx = \boxed{0}.$$
