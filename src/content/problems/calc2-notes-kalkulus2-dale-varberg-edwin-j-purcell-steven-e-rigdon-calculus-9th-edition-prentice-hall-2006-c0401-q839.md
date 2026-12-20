---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q839"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 39
question_label: "8.2 Exercise 39"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q839.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to \infty} \frac{\displaystyle\int_1^x \sqrt{1 + e^{-t}} \, dt}{x}$$

## Hint

Both numerator and denominator grow without bound. Apply l'Hôpital's Rule and differentiate the integral with the Fundamental Theorem of Calculus.

## Solution

The integral $\int_1^x \sqrt{1 + e^{-t}}\,dt$ tends to $\infty$ because the integrand is $\ge 1$. Hence the form is $\infty/\infty$. By l'Hôpital's Rule and the Fundamental Theorem of Calculus,

$$\lim_{x \to \infty} \frac{\displaystyle\int_1^x \sqrt{1 + e^{-t}} \, dt}{x} = \lim_{x \to \infty} \frac{\sqrt{1 + e^{-x}}}{1} = \sqrt{1 + 0} = 1$$

$$\boxed{1}$$
