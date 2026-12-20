---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q048"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 36
question_label: "8.4 Exercise 36"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q048.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Evaluate $\int_{-3}^3 \frac{x}{9-x^2}\,dx$ or show that it diverges. See Problem 35.

## Hint

An antiderivative is $-\frac{1}{2}\ln|9-x^2|$. Check each one-sided piece separately.

## Solution

The integrand is unbounded at $x = \pm 3$. An antiderivative is $-\frac{1}{2}\ln|9-x^2|$. On $[0,3)$ it tends to $+\infty$ as $x \to 3^-$, so $\int_0^3$ diverges. On $(-3,0]$ it also diverges, since $-\frac{1}{2}\ln|9-x^2| \to +\infty$ as $x \to -3^+$. Since a piece diverges, the integral diverges.