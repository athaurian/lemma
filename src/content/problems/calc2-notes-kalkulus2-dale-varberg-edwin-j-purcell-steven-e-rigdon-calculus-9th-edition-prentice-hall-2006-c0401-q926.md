---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q926"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 26
question_label: "8.3 Exercise 26"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q926.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the area of the region under the curve $y = 1/(x^2+x)$ to the right of $x = 1$.

## Hint

The area is $\int_1^{\infty} \frac{dx}{x(x+1)}$. Use partial fractions.

## Solution

The area is

$$\int_1^{\infty} \frac{dx}{x^2+x} = \int_1^{\infty} \left(\frac{1}{x} - \frac{1}{x+1}\right)dx = \left[\ln\frac{x}{x+1}\right]_1^{\infty}.$$

As $x \to \infty$, $\frac{x}{x+1} \to 1$, so the area is

$$0 - \ln\frac{1}{2} = \boxed{\ln 2}.$$
