---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q705"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 5
question_label: "8.1 Exercise 5"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q705.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to -2}\frac{x^2+6x+8}{x^2-3x-10}$$

## Hint

Both polynomials equal $0$ at $x=-2$. Apply l'Hôpital's Rule, or factor both quadratics.

## Solution

At $x=-2$, $x^2+6x+8=4-12+8=0$ and $x^2-3x-10=4+6-10=0$, so the form is $0/0$. By l'Hôpital's Rule,

$$\lim_{x\to -2}\frac{x^2+6x+8}{x^2-3x-10}=\lim_{x\to -2}\frac{2x+6}{2x-3}=\frac{2}{-7}=-\frac{2}{7}.$$

Factoring gives the same result: $\frac{(x+2)(x+4)}{(x+2)(x-5)}=\frac{x+4}{x-5}\to\frac{2}{-7}$.

$$\boxed{-\frac{2}{7}}$$