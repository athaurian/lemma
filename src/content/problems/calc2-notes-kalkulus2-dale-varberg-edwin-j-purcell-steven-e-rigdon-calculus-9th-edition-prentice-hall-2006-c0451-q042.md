---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q042"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 30
question_label: "8.4 Exercise 30"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q042.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_1^{10} \frac{dx}{x\ln^{100} x}$$

## Hint

The integrand is unbounded at $x=1$. An antiderivative is $-1/(99\ln^{99} x)$.

## Solution

The integrand is unbounded as $x \to 1^+$. For $x > 1$,

$$\int \frac{dx}{x\ln^{100} x} = \int (\ln x)^{-100}\,d(\ln x) = \frac{(\ln x)^{-99}}{-99} = -\frac{1}{99\ln^{99}x}.$$

As $x \to 1^+$, $\ln x \to 0^+$ and $-\frac{1}{99\ln^{99}x} \to -\infty$. Therefore the integral from $1$ to $10$ diverges.