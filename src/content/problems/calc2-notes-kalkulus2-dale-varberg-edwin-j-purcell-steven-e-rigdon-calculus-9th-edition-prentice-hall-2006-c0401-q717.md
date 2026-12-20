---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q717"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 17
question_label: "8.1 Exercise 17"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q717.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to 0^+}\frac{x^2}{\sin x-x}$$

## Hint

The form is $0/0$. Apply l'Hôpital's Rule twice and keep track of the sign of $\sin x$ for $x>0$.

## Solution

As $x\to 0^+$, $x^2\to 0$ and $\sin x-x\to 0$, so the form is $0/0$. By l'Hôpital's Rule,

$$\lim_{x\to 0^+}\frac{x^2}{\sin x-x}=\lim_{x\to 0^+}\frac{2x}{\cos x-1}.$$

This is again $0/0$, so apply the rule once more:

$$\lim_{x\to 0^+}\frac{2}{-\sin x}=-\infty,$$

since $\sin x\to 0^+$ as $x\to 0^+$.

$$\boxed{-\infty}$$