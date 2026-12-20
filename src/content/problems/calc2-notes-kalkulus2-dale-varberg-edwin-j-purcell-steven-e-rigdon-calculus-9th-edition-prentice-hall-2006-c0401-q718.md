---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q718"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 18
question_label: "8.1 Exercise 18"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q718.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to 0}\frac{e^x-\ln(1+x)-1}{x^2}$$

## Hint

The form is $0/0$, and it stays $0/0$ after one application of l'Hôpital's Rule. Apply it twice.

## Solution

At $x=0$, $e^x-\ln(1+x)-1=1-0-1=0$ and $x^2=0$. By l'Hôpital's Rule,

$$\lim_{x\to 0}\frac{e^x-\ln(1+x)-1}{x^2}=\lim_{x\to 0}\frac{e^x-\frac{1}{1+x}}{2x}.$$

The new form is again $0/0$ ($1-1=0$ over $0$), so apply the rule once more:

$$\lim_{x\to 0}\frac{e^x+\frac{1}{(1+x)^2}}{2}=\frac{1+1}{2}=1.$$

$$\boxed{1}$$