---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q131
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 45
question_label: '45'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q131.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Suppose that

$$f(2)=3,\quad f'(2)=4,\quad f''(2)=-1,\quad g(2)=2,\quad g'(2)=5.$$

Find each value.

- (a) $\dfrac{d}{dx}[f^2(x)+g^3(x)]$ at $x=2$
- (b) $\dfrac{d}{dx}[f(x)g(x)]$ at $x=2$
- (c) $\dfrac{d}{dx}[f(g(x))]$ at $x=2$
- (d) $D_x^2[f^2(x)]$ at $x=2$

## Hint

Apply the chain, product and sum rules symbolically first, then substitute the given values. For (d) differentiate $f^2$ twice.

## Solution

**(a)** $\dfrac{d}{dx}[f^2+g^3]=2ff'+3g^2g'$. At $x=2$:

$$2(3)(4)+3(2)^2(5)=24+60=\boxed{84}.$$

**(b)** $\dfrac{d}{dx}[fg]=f'g+fg'=4(2)+3(5)=\boxed{23}$.

**(c)** $\dfrac{d}{dx}[f(g(x))]=f'(g(x))\,g'(x)$. At $x=2$, $g(2)=2$, so

$$f'(2)\cdot 5=4\cdot 5=\boxed{20}.$$

**(d)** Let $u=f^2$. Then $u'=2ff'$ and $u''=2(f')^2+2ff''$. At $x=2$:

$$2(4)^2+2(3)(-1)=32-6=\boxed{26}.$$
