---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q707"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 7
question_label: "8.1 Exercise 7"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q707.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to 1^-}\frac{x^2-2x+2}{x^2-1}$$

## Hint

Check the form first: the numerator is not $0$ at $x=1$.

## Solution

As $x\to 1^-$, $x^2-2x+2\to 1-2+2=1$, while the denominator $x^2-1\to 0^-$ (because $x^2<1$ for $x<1$). This is not an indeterminate form, so l'Hôpital's Rule does not apply. The quotient is a positive number divided by a negative number of arbitrarily small size, so

$$\lim_{x\to 1^-}\frac{x^2-2x+2}{x^2-1}=-\infty.$$

$$\boxed{-\infty}$$