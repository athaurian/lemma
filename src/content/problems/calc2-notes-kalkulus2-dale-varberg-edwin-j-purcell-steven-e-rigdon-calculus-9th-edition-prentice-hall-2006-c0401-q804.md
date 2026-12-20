---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q804"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 4
question_label: "8.2 Exercise 4"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q804.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to \infty} \frac{3x}{\ln(100x + e^x)}$$

## Hint

Both numerator and denominator tend to $\infty$. Apply l'Hôpital's Rule, then divide numerator and denominator by $e^x$.

## Solution

The form is $\infty/\infty$. Applying l'Hôpital's Rule:

$$\lim_{x \to \infty} \frac{3x}{\ln(100x + e^x)} = \lim_{x \to \infty} \frac{3}{\dfrac{100 + e^x}{100x + e^x}} = \lim_{x \to \infty} \frac{3(100x + e^x)}{100 + e^x}$$

Divide numerator and denominator by $e^x$:

$$= \lim_{x \to \infty} \frac{3\left(\dfrac{100x}{e^x} + 1\right)}{\dfrac{100}{e^x} + 1} = \frac{3(0 + 1)}{0 + 1} = 3$$

$$\boxed{3}$$
