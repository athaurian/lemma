---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q722"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 22
question_label: "8.1 Exercise 22"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q722.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to 0}\frac{\sin x+\tan x}{e^x+e^{-x}-2}$$

## Hint

The form is $0/0$. After one application of l'Hôpital's Rule, examine the one-sided limits separately.

## Solution

At $x=0$, the numerator and denominator both equal $0$. By l'Hôpital's Rule,

$$\lim_{x\to 0}\frac{\sin x+\tan x}{e^x+e^{-x}-2}=\lim_{x\to 0}\frac{\cos x+\sec^2x}{e^x-e^{-x}}.$$

The numerator $\to 1+1=2$, while the denominator $\to 0$ and changes sign: $e^x-e^{-x}\sim 2x$ is positive for $x>0$ and negative for $x<0$. Therefore the right-hand limit is $+\infty$ and the left-hand limit is $-\infty$, so the two-sided limit does not exist.

$$\boxed{\text{does not exist}}$$