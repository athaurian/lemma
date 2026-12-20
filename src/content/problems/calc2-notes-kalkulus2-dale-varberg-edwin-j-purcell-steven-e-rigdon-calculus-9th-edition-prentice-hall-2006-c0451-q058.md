---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q058"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 46
question_label: "8.4 Exercise 46"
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

(Comparison Test) If $0 \le f(x) \le g(x)$ on $[a,\infty)$, it can be shown that the convergence of $\int_a^\infty g(x)\,dx$ implies the convergence of $\int_a^\infty f(x)\,dx$, and the divergence of $\int_a^\infty f(x)\,dx$ implies the divergence of $\int_a^\infty g(x)\,dx$. Use this to show that $\int_1^\infty \frac{1}{x^4(1+x^4)}\,dx$ converges. Hint: On $[1,\infty)$, $1/[x^4(1+x^4)] \le 1/x^4$.

## Hint

Compare with $1/x^4$ and use that $\int_1^\infty x^{-4}dx$ converges.

## Solution

On $[1,\infty)$ we have $1+x^4 \ge 1$, hence

$$0 \le \frac{1}{x^4(1+x^4)} \le \frac{1}{x^4}.$$

The comparison integral converges:

$$\int_1^\infty \frac{dx}{x^4} = \left[-\frac{1}{3x^3}\right]_1^\infty = \frac{1}{3}.$$

By the Comparison Test, $\int_1^\infty \frac{dx}{x^4(1+x^4)}$ converges as well.