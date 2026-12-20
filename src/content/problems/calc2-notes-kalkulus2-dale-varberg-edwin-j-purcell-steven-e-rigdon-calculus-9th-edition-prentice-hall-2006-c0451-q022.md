---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q022"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 10
question_label: "8.4 Exercise 10"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q022.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_0^1 \frac{x}{\sqrt{1-x^2}}\,dx$$

## Hint

Substitute $u = 1 - x^2$. The antiderivative is $-\sqrt{1-x^2}$.

## Solution

The integrand is unbounded as $x \to 1^-$. With $u = 1-x^2$, $du = -2x\,dx$, so an antiderivative is $-\sqrt{1-x^2}$, which has the finite limit $0$ at $x=1$. Therefore

$$\int_0^1 \frac{x}{\sqrt{1-x^2}}\,dx = \left[-\sqrt{1-x^2}\right]_0^1 = 0 - (-1) = 1.