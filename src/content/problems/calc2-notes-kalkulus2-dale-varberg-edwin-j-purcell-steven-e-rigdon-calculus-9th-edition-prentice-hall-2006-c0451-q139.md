---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q139"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 44
question_label: "Sample Test 44"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q139.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 41-44, use a comparison test (see Problem 46 of Section 8.4) to decide whether each integral converges or diverges.

$$\int_1^\infty \frac{\ln x}{x^3}\,dx$$

## Hint

Integrate by parts with $u = \ln x$, $dv = x^{-3}dx$.

## Solution

Integrate by parts with $u = \ln x$, $dv = x^{-3}dx$, $v = -\frac{1}{2x^2}$:

$$\int_1^\infty \frac{\ln x}{x^3}\,dx = \left[-\frac{\ln x}{2x^2}\right]_1^\infty + \int_1^\infty \frac{dx}{2x^3} = 0 + \left[-\frac{1}{4x^2}\right]_1^\infty = \frac{1}{4}.$$

The integral converges to $\frac{1}{4}$ (comparison with $1/x^2$ also shows convergence, since $\ln x \le x$).