---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q049"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 37
question_label: "8.4 Exercise 37"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q049.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Evaluate $\int_{-4}^4 \frac{1}{16-x^2}\,dx$ or show that it diverges. See Problem 35.

## Hint

Partial fractions give an antiderivative $\frac{1}{8}\ln\left|\frac{4+x}{4-x}\right|$.

## Solution

The integrand is unbounded at $x = \pm 4$. Partial fractions give

$$\frac{1}{16-x^2} = \frac{1}{8}\left(\frac{1}{4-x} + \frac{1}{4+x}\right),\qquad \int \frac{dx}{16-x^2} = \frac{1}{8}\ln\left|\frac{4+x}{4-x}\right|.$$

As $x \to 4^-$, $\frac{1}{8}\ln\left|\frac{4+x}{4-x}\right| \to +\infty$, so $\int_0^4$ diverges. The integral from $-4$ to $4$ therefore diverges.