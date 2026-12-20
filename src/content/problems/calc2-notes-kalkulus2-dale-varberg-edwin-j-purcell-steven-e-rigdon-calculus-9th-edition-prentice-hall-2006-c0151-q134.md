---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q134
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 48
question_label: '48'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q134.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Given that $D_x|x|=\dfrac{|x|}{x}$, $x\ne 0$, find a formula for

- (a) $D_x(|x|^2)$
- (b) $D_x^2|x|$
- (c) $D_x^3|x|$
- (d) $D_x^2(|x|^2)$

## Hint

$|x|^2=x^2$ for every $x$, while $\dfrac{|x|}{x}$ equals $1$ for $x>0$ and $-1$ for $x<0$, so its derivative is $0$ on each side of $0$.

## Solution

**(a)** $|x|^2=x^2$, so $D_x(|x|^2)=D_x(x^2)=\boxed{2x}$.

**(b)** $D_x|x|=\dfrac{|x|}{x}$ is $1$ on $(0,\infty)$ and $-1$ on $(-\infty,0)$. It is constant on each side, so

$$D_x^2|x|=D_x\left(\frac{|x|}{x}\right)=\boxed{0}\qquad (x\ne 0).$$

**(c)** The derivative of $0$ is $0$: $D_x^3|x|=\boxed{0}$.

**(d)** $D_x^2(|x|^2)=D_x^2(x^2)=\boxed{2}$.
