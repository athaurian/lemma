---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q043"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 31
question_label: "8.4 Exercise 31"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q043.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_{2c}^{4c} \frac{dx}{\sqrt{x^2-4c^2}}$$

## Hint

Use $\int dx/\sqrt{x^2-a^2} = \ln|x+\sqrt{x^2-a^2}|$ with $a = 2c$.

## Solution

Assume $c > 0$. The integrand is unbounded at $x = 2c$, and an antiderivative is $\ln|x+\sqrt{x^2-4c^2}|$. Then

$$\int_{2c}^{4c} \frac{dx}{\sqrt{x^2-4c^2}} = \left[\ln\left|x+\sqrt{x^2-4c^2}\right|\right]_{2c}^{4c} = \ln(4c+2\sqrt{3}c) - \ln(2c) = \ln(2+\sqrt{3}).$$

The integral converges to $\ln(2+\sqrt{3})$.