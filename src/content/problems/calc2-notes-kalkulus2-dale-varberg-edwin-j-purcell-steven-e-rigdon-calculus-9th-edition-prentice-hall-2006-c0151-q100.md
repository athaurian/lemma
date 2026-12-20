---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q100
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 14
question_label: '14'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q100.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 157 / book p. 148)
has_diagram: false
---

## Problem

Find the indicated derivative.

$$\frac{d}{dx}\sqrt{\frac{x^2-1}{x^3-x}}$$

## Hint

Simplify the fraction inside the square root first: $x^3-x=x(x^2-1)$.

## Solution

Since $x^3-x=x(x^2-1)$, the expression inside the radical simplifies:

$$\frac{x^2-1}{x^3-x}=\frac{x^2-1}{x(x^2-1)}=\frac{1}{x}\qquad (x\ne 0,\ x\ne\pm 1).$$

Thus, on the domain where the function is defined ($x>0$, $x\ne 1$),

$$\frac{d}{dx}\sqrt{\frac{1}{x}}=\frac{d}{dx}x^{-1/2}=-\frac{1}{2}x^{-3/2}=\boxed{-\frac{1}{2x^{3/2}}}.$$
