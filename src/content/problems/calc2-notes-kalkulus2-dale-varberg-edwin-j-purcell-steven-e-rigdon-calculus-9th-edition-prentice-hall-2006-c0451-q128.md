---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q128"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 33
question_label: "Sample Test 33"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q128.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 19-38, evaluate the given improper integral or show that it diverges.

$$\int_{-\infty}^\infty \frac{x}{x^2+1}\,dx$$

## Hint

An antiderivative is $\frac{1}{2}\ln(x^2+1)$, which is unbounded at both ends.

## Solution

An antiderivative is $\frac{1}{2}\ln(x^2+1)$. As $x \to \infty$ it tends to $\infty$, and as $x \to -\infty$ it also tends to $\infty$, so both $\int_0^\infty$ and $\int_{-\infty}^0$ diverge. Hence the integral diverges. (Its Cauchy principal value would be $0$, but that is not the value of the improper integral.)