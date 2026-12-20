---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q106
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q106.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Find the indicated derivative.

$$\frac{d}{dt}[\sin^2(\cos 4t)]$$

## Hint

Chain rule twice: outer square, then $\sin$, then $\cos 4t$. Recall $2\sin u\cos u=\sin 2u$.

## Solution

Let $u=\cos 4t$. Since $\dfrac{d}{du}\sin^2 u=\sin 2u$ and $\dfrac{du}{dt}=-4\sin 4t$,

$$\frac{d}{dt}[\sin^2(\cos 4t)]=\sin(2\cos 4t)\cdot(-4\sin 4t)=\boxed{-4\sin 4t\,\sin(2\cos 4t)}.$$
