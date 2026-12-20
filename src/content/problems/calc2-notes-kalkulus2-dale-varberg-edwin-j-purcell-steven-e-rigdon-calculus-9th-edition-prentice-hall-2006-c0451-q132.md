---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q132"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 37
question_label: "Sample Test 37"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q132.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 19-38, evaluate the given improper integral or show that it diverges.

$$\int_{-3}^3 \frac{x}{\sqrt{9-x^2}}\,dx$$

## Hint

The integrand is odd and the two endpoint singularities are of square-root type.

## Solution

The integrand $\frac{x}{\sqrt{9-x^2}}$ is odd and the singularities at $\pm3$ are integrable (an antiderivative $-\sqrt{9-x^2}$ is continuous there). Split at $0$:

$$\int_{-3}^0 \frac{x\,dx}{\sqrt{9-x^2}} = \left[-\sqrt{9-x^2}\right]_{-3}^0 = -3, \qquad \int_0^3 \frac{x\,dx}{\sqrt{9-x^2}} = \left[-\sqrt{9-x^2}\right]_0^3 = 3.$$

The integral converges to $-3 + 3 = 0$.