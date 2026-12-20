---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q126"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 31
question_label: "Sample Test 31"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q126.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 19-38, evaluate the given improper integral or show that it diverges.

$$\int_3^5 \frac{dx}{(4-x)^{2/3}}$$

## Hint

The integrand blows up at $x=4$. Split there and use the symmetry about $4$.

## Solution

The integrand is unbounded at $x=4$. With the real cube root, $(4-x)^{2/3} = |4-x|^{2/3}$ is symmetric about $4$, and an antiderivative on $[3,4)$ is $-3(4-x)^{1/3}$, while on $(4,5]$ it is $3(x-4)^{1/3}$. Splitting:

$$\int_3^4 \frac{dx}{(4-x)^{2/3}} = \left[-3(4-x)^{1/3}\right]_3^4 = 0 + 3 = 3,$$

$$\int_4^5 \frac{dx}{(4-x)^{2/3}} = \left[3(x-4)^{1/3}\right]_4^5 = 3 - 0 = 3.$$

The integral converges to $3 + 3 = 6$.