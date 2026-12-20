---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q136
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 50
question_label: '50'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q136.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Find the linear approximation to the following functions at the given points.

- (a) $\sqrt{x+1}$ at $a=3$
- (b) $x\cos x$ at $a=1$

## Hint

The linear approximation at $a$ is $L(x)=f(a)+f'(a)(x-a)$.

## Solution

Use $L(x)=f(a)+f'(a)(x-a)$.

**(a)** $f(x)=\sqrt{x+1}$: $f(3)=2$ and $f'(x)=\dfrac{1}{2\sqrt{x+1}}$, so $f'(3)=\dfrac{1}{4}$. Hence

$$L(x)=2+\frac{1}{4}(x-3)=\boxed{\frac{x}{4}+\frac{5}{4}}.$$

**(b)** $f(x)=x\cos x$: $f(1)=\cos 1$ and $f'(x)=\cos x-x\sin x$, so $f'(1)=\cos 1-\sin 1$. Hence

$$\boxed{L(x)=\cos 1+(\cos 1-\sin 1)(x-1)}.$$
