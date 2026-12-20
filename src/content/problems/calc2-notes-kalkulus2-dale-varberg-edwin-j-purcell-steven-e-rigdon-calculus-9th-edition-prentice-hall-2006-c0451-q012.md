---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q012"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 4
question_label: "8.4 Concepts Review 4"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q012.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

The improper integral $\int_0^1 (1/x^p)\,dx$ converges if and only if ____.

## Hint

Compute the integral for $p \neq 1$ and for $p = 1$ separately, and see for which $p$ the limit at $0^+$ is finite.

## Solution

For $p \neq 1$ and $0 < a < 1$,

$$\int_a^1 x^{-p}\,dx = \left[\frac{x^{1-p}}{1-p}\right]_a^1 = \frac{1 - a^{1-p}}{1-p}.$$

As $a \to 0^+$ this has a finite limit exactly when $1 - p > 0$, i.e. $p < 1$ (the limit is then $1/(1-p)$). For $p > 1$ the term $a^{1-p} \to \infty$, and for $p = 1$ the integral is $\bigl[\ln x\bigr]_a^1 = -\ln a \to \infty$. Hence the integral converges **if and only if $p < 1$**.