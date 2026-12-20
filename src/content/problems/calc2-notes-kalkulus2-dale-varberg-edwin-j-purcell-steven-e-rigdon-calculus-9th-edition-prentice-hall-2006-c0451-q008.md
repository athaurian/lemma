---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q008"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 43
question_label: "8.3 Exercise 43"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q008.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 451)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Approximate $\int_{-a}^{a} \frac{1}{\sqrt{2\pi}} \exp(-x^2/2)\,dx$ for $a = 1, 2, 3$, and $4$.

## Hint

Recognize the standard normal density and write the integral in terms of the error function.

## Solution

The integrand is the standard normal density, so

$$\int_{-a}^{a} \frac{1}{\sqrt{2\pi}} e^{-x^2/2}\,dx = \operatorname{erf}\!\left(\frac{a}{\sqrt{2}}\right).$$

| $a$ | $\int_{-a}^{a} \frac{1}{\sqrt{2\pi}} e^{-x^2/2}\,dx$ |
| --- | --- |
| $1$ | $0.68269$ |
| $2$ | $0.95450$ |
| $3$ | $0.99730$ |
| $4$ | $0.99994$ |

The values approach $1$, the total area under the density, as $a$ grows.
