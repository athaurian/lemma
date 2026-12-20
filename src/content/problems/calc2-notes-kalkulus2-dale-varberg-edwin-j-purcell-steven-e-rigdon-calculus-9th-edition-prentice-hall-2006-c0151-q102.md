---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q102
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q102.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 157 / book p. 148)
has_diagram: false
---

## Problem

Find the indicated derivative.

$$\frac{d}{dt}[\sin(t^2)-\sin^2(t)]$$

## Hint

Chain rule on each term: $\sin(t^2)$ has outer function $\sin$ and inner $t^2$, and $\sin^2 t$ means $(\sin t)^2$.

## Solution

Differentiate each term with the chain rule:

$$\frac{d}{dt}\sin(t^2)=\cos(t^2)\cdot 2t,\qquad \frac{d}{dt}\sin^2 t=2\sin t\cos t .$$

Therefore

$$\frac{d}{dt}[\sin(t^2)-\sin^2(t)]=\boxed{2t\cos(t^2)-\sin 2t},$$

using $2\sin t\cos t=\sin 2t$ for the last term.
