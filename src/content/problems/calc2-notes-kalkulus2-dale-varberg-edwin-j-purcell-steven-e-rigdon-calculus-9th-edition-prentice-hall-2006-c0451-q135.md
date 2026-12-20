---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q135"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 40
question_label: "Sample Test 40"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q135.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

For what values of $p$ does the integral $\int_0^1 \frac{1}{x^p}\,dx$ converge and for what values does it diverge?

## Hint

Evaluate $\int_a^1 x^{-p}dx$ and let $a \to 0^+$.

## Solution

For $p \neq 1$:

$$\int_a^1 \frac{dx}{x^p} = \frac{1 - a^{1-p}}{1-p}.$$

As $a \to 0^+$ this converges exactly when $1 - p > 0$, i.e. $p < 1$ (value $\frac{1}{1-p}$). For $p = 1$ the integral is $-\ln a \to \infty$. Hence the integral converges for $p < 1$ and diverges for $p \ge 1$.