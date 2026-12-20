---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q831"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 31
question_label: "8.2 Exercise 31"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q831.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to 0^+} \left(1 + 2e^x\right)^{1/x}$$

## Hint

The base tends to $3 > 1$ and the exponent to $+\infty$. Take logarithms and check the sign.

## Solution

Set $y = (1 + 2e^x)^{1/x}$. Then

$$\ln y = \frac{\ln(1 + 2e^x)}{x}$$

As $x \to 0^+$, $\ln(1 + 2e^x) \to \ln 3 > 0$ while $x \to 0^+$, so

$$\ln y \to +\infty$$

Therefore $y = e^{\ln y} \to \infty$.

$$\boxed{\infty}$$
