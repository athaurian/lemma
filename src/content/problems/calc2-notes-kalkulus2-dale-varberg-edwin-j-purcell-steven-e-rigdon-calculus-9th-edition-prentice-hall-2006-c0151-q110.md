---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q110
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 24
question_label: '24'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q110.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Find $g''(0)$ if $g(x)=\sin 3x+\sin^2 3x$.

## Hint

Differentiate twice. For $\sin^2 3x$ use the chain rule (or $\sin^2 3x=\tfrac{1-\cos 6x}{2}$).

## Solution

First derivative:

$$g'(x)=3\cos 3x+2\sin 3x\cdot 3\cos 3x=3\cos 3x+3\sin 6x .$$

Second derivative:

$$g''(x)=-9\sin 3x+18\cos 6x .$$

At $x=0$:

$$g''(0)=-9\sin 0+18\cos 0=\boxed{18}.$$
