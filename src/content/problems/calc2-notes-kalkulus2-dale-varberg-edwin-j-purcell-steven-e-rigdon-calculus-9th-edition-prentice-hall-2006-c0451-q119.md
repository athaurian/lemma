---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q119"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 24
question_label: "Sample Test 24"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q119.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 19-38, evaluate the given improper integral or show that it diverges.

$$\int_{1/2}^2 \frac{dx}{x(\ln x)^{1/5}}$$

## Hint

The integrand is unbounded at $x=1$. An antiderivative is $\frac{5}{4}(\ln x)^{4/5}$ (real power).

## Solution

The integrand is unbounded at $x=1$ because $\ln 1 = 0$. With the real interpretation of the fifth root, an antiderivative is $\frac{5}{4}|\ln x|^{4/5}$, which is continuous at $x=1$ with value $0$. Hence

$$\int_{1/2}^2 \frac{dx}{x(\ln x)^{1/5}} = \left[\frac{5}{4}|\ln x|^{4/5}\right]_{1/2}^2 = \frac{5}{4}(\ln 2)^{4/5} - \frac{5}{4}(\ln 2)^{4/5} = 0.$$

The integral converges to $0$: the negative contribution on $(1/2,1)$ cancels the positive one on $(1,2)$.