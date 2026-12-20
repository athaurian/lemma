---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q730"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 30
question_label: "8.1 Exercise 30"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q730.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 437)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Let

$$f(x)=\begin{cases}\frac{\ln x}{x-1}, & \text{if } x\neq 1\\ c, & \text{if } x=1\end{cases}$$

What value of $c$ makes $f(x)$ continuous at $x=1$?

## Hint

Continuity at $1$ requires $c=\lim_{x\to 1}\frac{\ln x}{x-1}$. Evaluate it with l'Hôpital's Rule.

## Solution

For $f$ to be continuous at $x=1$, the value $c=f(1)$ must equal $\lim_{x\to 1}f(x)=\lim_{x\to 1}\frac{\ln x}{x-1}$. The form is $0/0$, so by l'Hôpital's Rule

$$c=\lim_{x\to 1}\frac{1/x}{1}=1.$$

$$\boxed{c=1}$$