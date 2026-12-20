---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q019"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 7
question_label: "8.4 Exercise 7"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q019.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_{-1}^{3} \frac{1}{x^3}\,dx$$

## Hint

The integrand is unbounded at $x=0$, which lies inside the interval. Split the integral there.

## Solution

The integrand is unbounded at $x=0$, inside $[-1,3]$, so the integral is $\int_{-1}^0 x^{-3}dx + \int_0^3 x^{-3}dx$. The antiderivative is $-\frac{1}{2x^2}$, which tends to $-\infty$ as $x \to 0$ from either side. For example,

$$\int_{a}^{3} x^{-3}\,dx = \left[-\frac{1}{2x^2}\right]_{a}^{3} = -\frac{1}{18} + \frac{1}{2a^2} \to \infty \quad (a \to 0^+).$$

At least one piece diverges, so the integral diverges.