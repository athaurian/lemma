---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q421
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.4"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps24
question_number: 21
question_label: '21'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q421.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 127 / book p. 118)"
has_diagram: false
---

## Problem

Use the trigonometric identity $\sin 2x = 2\sin x\cos x$ along with the Product Rule to find $D_x \sin 2x$.

## Hint

Differentiate $2\sin x\cos x$ and simplify with $\cos^2 x - \sin^2 x = \cos 2x$.

## Solution

Write $\sin 2x = 2\sin x\cos x$. The Product Rule gives
$$D_x \sin 2x = 2\left[(\cos x)(\cos x) + (\sin x)(-\sin x)\right] = 2(\cos^2 x - \sin^2 x).$$

Since $\cos^2 x - \sin^2 x = \cos 2x$,
$$D_x \sin 2x = 2\cos 2x.$$
