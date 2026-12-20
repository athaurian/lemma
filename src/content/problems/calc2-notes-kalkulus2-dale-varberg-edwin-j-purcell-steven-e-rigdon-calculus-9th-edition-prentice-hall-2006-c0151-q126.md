---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q126
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 40
question_label: '40'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q126.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Find $D_x^{20}y$ in each case.

- (a) $y=x^{19}+x^{12}+x^5+10$
- (b) $y=x^{20}+x^{19}+x^{18}$
- (c) $y=7x^{21}+3x^{20}$
- (d) $y=\sin x+\cos x$
- (e) $y=\sin 2x$
- (f) $y=\dfrac{1}{x}$

## Hint

For powers, $D_x^n x^m=\dfrac{m!}{(m-n)!}x^{m-n}$ when $m\ge n$ and $0$ when $m<n$. For sine and cosine, derivatives repeat with period four. For $\sin 2x$ each derivative also brings down a factor $2$.

## Solution

For a power, $D_x^{20}x^m$ is $\dfrac{m!}{(m-20)!}x^{m-20}$ if $m\ge 20$ and $0$ otherwise.

**(a)** All powers are below $20$: $\boxed{0}$.

**(b)** Only $x^{20}$ survives: $\boxed{20! = 2432902008176640000}$.

**(c)** $D_x^{20}(7x^{21})=7\cdot 21!\,x$ and $D_x^{20}(3x^{20})=3\cdot 20!$, so

$$\boxed{7\cdot 21!\,x+3\cdot 20!}.$$

**(d)** Derivatives of $\sin x$ and $\cos x$ repeat with period $4$, and $20$ is a multiple of $4$:

$$D_x^{20}(\sin x+\cos x)=\boxed{\sin x+\cos x}.$$

**(e)** $D_x^n\sin 2x=2^n\sin\left(2x+\dfrac{n\pi}{2}\right)$, so for $n=20$:

$$D_x^{20}\sin 2x=2^{20}\sin(2x+10\pi)=\boxed{2^{20}\sin 2x=1048576\sin 2x}.$$

**(f)** $y=x^{-1}$, so

$$D_x^{20}x^{-1}=(-1)^{20}\,20!\,x^{-21}=\boxed{\frac{20!}{x^{21}}}.$$
