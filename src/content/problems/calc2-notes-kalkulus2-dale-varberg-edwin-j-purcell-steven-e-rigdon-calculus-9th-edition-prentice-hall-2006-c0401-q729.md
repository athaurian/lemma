---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q729"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 29
question_label: "8.1 Exercise 29"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q729.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 437)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Let

$$f(x)=\begin{cases}\frac{e^x-1}{x}, & \text{if } x\neq 0\\ c, & \text{if } x=0\end{cases}$$

What value of $c$ makes $f(x)$ continuous at $x=0$?

## Hint

Continuity at $0$ requires $c=\lim_{x\to 0}\frac{e^x-1}{x}$. Evaluate it with l'Hôpital's Rule.

## Solution

For $f$ to be continuous at $x=0$, the value $c=f(0)$ must equal $\lim_{x\to 0}f(x)=\lim_{x\to 0}\frac{e^x-1}{x}$. The form is $0/0$, so by l'Hôpital's Rule

$$c=\lim_{x\to 0}\frac{e^x}{1}=1.$$

$$\boxed{c=1}$$