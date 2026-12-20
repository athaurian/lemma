---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q114
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q114.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Find $h''(0)$ if $h(t)=(\sin 2t+\cos 3t)^5$.

## Hint

Differentiate once with the chain rule, then apply the product and chain rules again. At $t=0$, $\sin 0=0$ and $\cos 0=1$.

## Solution

First derivative, with $u=\sin 2t+\cos 3t$ and $u'=2\cos 2t-3\sin 3t$:

$$h'(t)=5u^4u'=5(\sin 2t+\cos 3t)^4(2\cos 2t-3\sin 3t).$$

Differentiate again with the product rule:

$$h''(t)=20(\sin 2t+\cos 3t)^3(2\cos 2t-3\sin 3t)^2+5(\sin 2t+\cos 3t)^4(-4\sin 2t-9\cos 3t).$$

At $t=0$: $u=1$, $u'=2$, $u''=-9$. Hence

$$h''(0)=20\cdot 1\cdot 4+5\cdot 1\cdot(-9)=80-45=\boxed{35}.$$
