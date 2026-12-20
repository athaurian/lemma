---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q028"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 16
question_label: "8.4 Exercise 16"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q028.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_0^3 \frac{dx}{x^2+x-2}$$

## Hint

Factor $x^2+x-2 = (x-1)(x+2)$. The integrand is unbounded at $x=1$.

## Solution

Since $x^2+x-2 = (x-1)(x+2)$, partial fractions give

$$\frac{1}{x^2+x-2} = \frac{1}{3}\left(\frac{1}{x-1} - \frac{1}{x+2}\right),$$

so an antiderivative is $\frac{1}{3}\left(\ln|x-1| - \ln|x+2|\right)$. As $x \to 1$, $\ln|x-1| \to -\infty$, so the integral diverges (both one-sided pieces diverge).