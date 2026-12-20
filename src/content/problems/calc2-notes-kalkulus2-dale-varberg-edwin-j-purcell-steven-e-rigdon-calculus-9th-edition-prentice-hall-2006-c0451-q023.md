---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q023"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 11
question_label: "8.4 Exercise 11"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q023.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_0^4 \frac{dx}{(2-3x)^{1/3}}$$

## Hint

The integrand is unbounded at $x = 2/3$. Split the integral there and use the real cube root.

## Solution

The integrand is unbounded at $x = 2/3$, where $2-3x = 0$. An antiderivative is $-\frac{1}{2}(2-3x)^{2/3}$ (real cube root), so split at the singularity:

$$\int_0^{2/3} \frac{dx}{(2-3x)^{1/3}} = \left[-\frac{1}{2}(2-3x)^{2/3}\right]_0^{2/3} = 0 + \frac{1}{2}2^{2/3},$$

$$\int_{2/3}^4 \frac{dx}{(2-3x)^{1/3}} = \left[-\frac{1}{2}(2-3x)^{2/3}\right]_{2/3}^4 = -\frac{1}{2}10^{2/3} - 0.$$

Adding, the integral converges to $\frac{1}{2}\left(2^{2/3} - 10^{2/3}\right)$.