---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q027"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 15
question_label: "8.4 Exercise 15"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q027.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_{-2}^{-1} \frac{dx}{(x+1)^{4/3}}$$

## Hint

The integrand is unbounded at the upper endpoint $x = -1$. Look at the limit of the antiderivative.

## Solution

The integrand is unbounded as $x \to -1^-$. For $b < -1$,

$$\int_{-2}^{b} (x+1)^{-4/3}\,dx = \left[-3(x+1)^{-1/3}\right]_{-2}^{b} = -3(b+1)^{-1/3} + 3(-1)^{-1/3}.$$

As $b \to -1^-$, $(b+1)^{1/3} \to 0^-$, so $-3(b+1)^{-1/3} \to +\infty$. The integral diverges.