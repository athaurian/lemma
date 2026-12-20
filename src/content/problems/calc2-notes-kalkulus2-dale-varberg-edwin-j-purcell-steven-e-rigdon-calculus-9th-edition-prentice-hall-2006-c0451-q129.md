---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q129"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 34
question_label: "Sample Test 34"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q129.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 19-38, evaluate the given improper integral or show that it diverges.

$$\int_{-\infty}^\infty \frac{x}{1+x^4}\,dx$$

## Hint

The integrand is odd and bounded by an integrable function, so the two tails converge.

## Solution

The integrand $f(x) = \frac{x}{1+x^4}$ is odd. For $x \ge 1$, $0 \le f(x) \le \frac{x}{x^4} = \frac{1}{x^3}$, and $\int_1^\infty x^{-3}dx$ converges, so $\int_0^\infty f$ converges by comparison, and by oddness $\int_{-\infty}^0 f$ converges too. For an odd function the two halves cancel:

$$\int_{-\infty}^\infty \frac{x}{1+x^4}\,dx = 0.$$