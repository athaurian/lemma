---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q025"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 13
question_label: "8.4 Exercise 13"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q025.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_0^4 \frac{x}{16-2x^2}\,dx$$

## Hint

The integrand is unbounded at $x = 2\sqrt{2}$. Check the behavior of the logarithm there.

## Solution

The integrand is unbounded at $x = 2\sqrt{2}$, where $16-2x^2 = 0$. An antiderivative is

$$\int \frac{x\,dx}{16-2x^2} = -\frac{1}{4}\ln\left|16-2x^2\right|.$$

As $x \to (2\sqrt{2})^-$, $|16-2x^2| \to 0^+$ and $-\frac{1}{4}\ln|16-2x^2| \to +\infty$. Hence the piece $\int_0^{2\sqrt{2}}$ diverges, and the whole integral diverges.