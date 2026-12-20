---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q733"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 33
question_label: "8.1 Exercise 33"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 437)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

L'Hôpital's Rule in its 1696 form said this: If $\lim_{x\to a}f(x)=\lim_{x\to a}g(x)=0$, then $\lim_{x\to a}f(x)/g(x)=f'(a)/g'(a)$, provided that $f'(a)$ and $g'(a)$ both exist and $g'(a)\neq 0$. Prove this result without recourse to Cauchy's Mean Value Theorem.

## Hint

Divide numerator and denominator by $x-a$ and recognize two difference quotients.

## Solution

Since $\lim_{x\to a}f(x)=\lim_{x\to a}g(x)=0$ and $f$ and $g$ are differentiable at $a$, both are continuous at $a$, so $f(a)=g(a)=0$. For $x\neq a$,

$$\frac{f(x)}{g(x)}=\frac{\frac{f(x)-f(a)}{x-a}}{\frac{g(x)-g(a)}{x-a}}.$$

By the definition of the derivative, the numerator approaches $f'(a)$ and the denominator approaches $g'(a)$ as $x\to a$. Since $g'(a)\neq 0$, the quotient rule for limits gives

$$\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{f'(a)}{g'(a)}.$$

$$\boxed{\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{f'(a)}{g'(a)}}$$