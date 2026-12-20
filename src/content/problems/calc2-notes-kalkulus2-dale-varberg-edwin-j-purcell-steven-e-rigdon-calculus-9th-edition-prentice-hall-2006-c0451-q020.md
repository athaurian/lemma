---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q020"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 8
question_label: "8.4 Exercise 8"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q020.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_{-5}^{5} \frac{1}{x^{2/3}}\,dx$$

## Hint

The integrand is unbounded at $x=0$. The antiderivative $3x^{1/3}$ is continuous there, so the integral converges.

## Solution

The integrand is unbounded at $x=0$. Using the real cube root, an antiderivative of $x^{-2/3}$ is $3x^{1/3}$, which is continuous at $0$. Splitting at the singular point,

$$\int_{-5}^{5} x^{-2/3}\,dx = \left[3x^{1/3}\right]_{-5}^{5} = 3\sqrt[3]{5} - 3\sqrt[3]{-5} = 3\sqrt[3]{5} + 3\sqrt[3]{5} = 6\sqrt[3]{5}.