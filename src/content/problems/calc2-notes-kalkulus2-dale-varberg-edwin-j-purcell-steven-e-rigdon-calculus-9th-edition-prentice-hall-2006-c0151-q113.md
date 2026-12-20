---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q113
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 27
question_label: '27'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q113.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Find $f'(2)$ if $f(x)=(x-1)^3(\sin \pi x-x)^2$.

## Hint

Product rule, with the chain rule on $(\sin \pi x-x)^2$. Evaluate at $x=2$, where $\sin 2\pi=0$ and $\cos 2\pi=1$.

## Solution

By the product and chain rules,

$$f'(x)=3(x-1)^2(\sin \pi x-x)^2+(x-1)^3\cdot 2(\sin \pi x-x)(\pi\cos \pi x-1).$$

At $x=2$: $x-1=1$, $\sin 2\pi-2=-2$, $\pi\cos 2\pi-1=\pi-1$. Therefore

$$f'(2)=3\cdot(-2)^2+1\cdot 2\cdot(-2)(\pi-1)=12-4\pi+4=\boxed{16-4\pi}.$$
