---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q070"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 58
question_label: "8.4 Exercise 58"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Suppose that $0 < p < q$ and $\int_0^\infty \frac{1}{x^p+x^q}\,dx$ converges. What can you say about $p$ and $q$?

## Hint

Near $0$ the integrand behaves like $x^{-p}$, and near $\infty$ like $x^{-q}$.

## Solution

Since $0 < p < q$, near $0$ we have $x^p+x^q = x^p(1+x^{q-p}) \sim x^p$, so the integral converges at $0$ exactly when $\int_0 x^{-p}dx$ converges, i.e. $p < 1$. Near $\infty$, $x^p+x^q = x^q(x^{p-q}+1) \sim x^q$, so it converges at $\infty$ exactly when $\int^\infty x^{-q}dx$ converges, i.e. $q > 1$.

Therefore convergence forces $p < 1$ and $q > 1$. Conversely, if $p<1$ and $q>1$ the two comparisons prove convergence. So the conclusion is: $p < 1$ and $q > 1$.