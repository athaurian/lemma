---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q704"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 4
question_label: "8.1 Exercise 4"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q704.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to 0}\frac{\tan^{-1}3x}{\sin^{-1}x}$$

## Hint

Both inverse functions equal $0$ at $x=0$. Use $\frac{d}{dx}\tan^{-1}u=\frac{u'}{1+u^2}$ and $\frac{d}{dx}\sin^{-1}x=\frac{1}{\sqrt{1-x^2}}$.

## Solution

As $x\to 0$, $\tan^{-1}3x\to 0$ and $\sin^{-1}x\to 0$, so the form is $0/0$. By l'Hôpital's Rule,

$$\lim_{x\to 0}\frac{\tan^{-1}3x}{\sin^{-1}x}=\lim_{x\to 0}\frac{\frac{3}{1+9x^2}}{\frac{1}{\sqrt{1-x^2}}}=\lim_{x\to 0}\frac{3\sqrt{1-x^2}}{1+9x^2}=\frac{3}{1}=3.$$

$$\boxed{3}$$