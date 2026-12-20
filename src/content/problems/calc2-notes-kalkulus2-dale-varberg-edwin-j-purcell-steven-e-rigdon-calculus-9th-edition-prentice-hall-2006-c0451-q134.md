---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q134"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 39
question_label: "Sample Test 39"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q134.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

For what values of $p$ does the integral $\int_1^\infty \frac{1}{x^p}\,dx$ converge and for what values does it diverge?

## Hint

Evaluate $\int_1^b x^{-p}dx$ for $p \neq 1$ and for $p = 1$.

## Solution

For $p \neq 1$:

$$\int_1^b \frac{dx}{x^p} = \frac{b^{1-p} - 1}{1-p}.$$

As $b \to \infty$ this converges exactly when $1 - p < 0$, i.e. $p > 1$ (value $\frac{1}{p-1}$). For $p = 1$ the integral is $\ln b \to \infty$. Hence the integral converges for $p > 1$ and diverges for $p \le 1$.