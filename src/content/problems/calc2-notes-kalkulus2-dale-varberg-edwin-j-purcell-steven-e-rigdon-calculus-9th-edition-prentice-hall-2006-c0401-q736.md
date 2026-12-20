---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q736"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 36
question_label: "8.1 Exercise 36"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q736.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 437)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Use a CAS to evaluate the limits in Problems 34-37.

$$\lim_{x\to 0}\frac{1-\cos(x^2)}{x^3\sin x}$$

## Hint

Both numerator and denominator equal $0$ at $x=0$. Use $1-\cos u\sim\frac{u^2}{2}$ and $\sin x\sim x$.

## Solution

With $1-\cos u=\frac{u^2}{2}+O(u^4)$ for $u=x^2$, the numerator is $\frac{x^4}{2}+O(x^8)$, while the denominator is $x^3(x+O(x^3))=x^4+O(x^6)$. Hence

$$\lim_{x\to 0}\frac{1-\cos(x^2)}{x^3\sin x}=\lim_{x\to 0}\frac{\frac{x^4}{2}+O(x^8)}{x^4+O(x^6)}=\frac{1}{2},$$

which is also what a CAS returns.

$$\boxed{\frac{1}{2}}$$