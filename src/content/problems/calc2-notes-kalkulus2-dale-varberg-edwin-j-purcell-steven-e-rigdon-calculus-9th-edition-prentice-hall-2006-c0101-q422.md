---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q422
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.4"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps24
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q422.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 127 / book p. 118)"
has_diagram: false
---

## Problem

Use the trigonometric identity $\cos 2x = 2\cos^2 x - 1$ along with the Product Rule to find $D_x \cos 2x$.

## Hint

Differentiate $2\cos^2 x - 1$ and simplify with $2\sin x\cos x = \sin 2x$.

## Solution

Write $\cos 2x = 2\cos^2 x - 1 = 2\cos x\cos x - 1$. The Product Rule gives
$$D_x \cos 2x = 2\left[(-\sin x)(\cos x) + (\cos x)(-\sin x)\right] = -4\sin x\cos x.$$

Since $2\sin x\cos x = \sin 2x$,
$$D_x \cos 2x = -2\sin 2x.$$
