---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q120"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 25
question_label: "Sample Test 25"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q120.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 19-38, evaluate the given improper integral or show that it diverges.

$$\int_1^\infty \frac{dx}{x^2+x^4}$$

## Hint

Partial fractions: $\frac{1}{x^2(1+x^2)} = \frac{1}{x^2} - \frac{1}{1+x^2}$.

## Solution

Since $\frac{1}{x^2+x^4} = \frac{1}{x^2(1+x^2)} = \frac{1}{x^2} - \frac{1}{1+x^2}$,

$$\int_1^\infty \frac{dx}{x^2+x^4} = \left[-\frac{1}{x} - \arctan x\right]_1^\infty = \left(0 - \frac{\pi}{2}\right) - \left(-1 - \frac{\pi}{4}\right) = 1 - \frac{\pi}{4}.