---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q803"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 3
question_label: "8.2 Exercise 3"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q803.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to \infty} \frac{x^{10000}}{e^x}$$

## Hint

The form is $\infty/\infty$. Each application of l'Hôpital's Rule lowers the power of $x$ by one.

## Solution

The limit has the form $\infty/\infty$. Differentiate numerator and denominator repeatedly. After one application:

$$\lim_{x \to \infty} \frac{x^{10000}}{e^x} = \lim_{x \to \infty} \frac{10000 x^{9999}}{e^x}$$

Each further application reduces the exponent by $1$ and multiplies by the next factor. After $10000$ applications:

$$= \lim_{x \to \infty} \frac{10000!}{e^x} = 0$$

$$\boxed{0}$$
