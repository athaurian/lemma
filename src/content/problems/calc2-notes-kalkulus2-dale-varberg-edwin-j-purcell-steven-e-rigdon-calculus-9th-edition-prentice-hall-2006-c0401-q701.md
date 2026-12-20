---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q701"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 1
question_label: "8.1 Exercise 1"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q701.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to 0}\frac{2x-\sin x}{x}$$

## Hint

Both numerator and denominator equal $0$ at $x=0$, so apply l'Hôpital's Rule once.

## Solution

As $x\to 0$, $2x-\sin x\to 0$ and $x\to 0$, so the limit has the indeterminate form $0/0$. By l'Hôpital's Rule,

$$\lim_{x\to 0}\frac{2x-\sin x}{x}=\lim_{x\to 0}\frac{2-\cos x}{1}=2-1=1.$$

Equivalently, $\frac{2x-\sin x}{x}=2-\frac{\sin x}{x}\to 2-1=1$.

$$\boxed{1}$$