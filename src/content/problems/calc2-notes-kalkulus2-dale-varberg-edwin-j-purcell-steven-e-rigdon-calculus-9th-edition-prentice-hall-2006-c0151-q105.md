---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q105
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q105.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Find the indicated derivative.

$$\frac{d}{d\theta}[\sin^2(\sin(\pi\theta))]$$

## Hint

Apply the chain rule twice: outer square, then $\sin$, then $\pi\theta$. Recall $2\sin u\cos u=\sin 2u$.

## Solution

Let $u=\sin(\pi\theta)$. Then $\sin^2 u$ has derivative

$$\frac{d}{du}\sin^2 u=2\sin u\cos u=\sin 2u,$$

and

$$\frac{du}{d\theta}=\cos(\pi\theta)\cdot\pi .$$

By the chain rule,

$$\frac{d}{d\theta}[\sin^2(\sin(\pi\theta))]=\sin(2\sin(\pi\theta))\cdot\pi\cos(\pi\theta)=\boxed{\pi\cos(\pi\theta)\,\sin(2\sin(\pi\theta))}.$$
