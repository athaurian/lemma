---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q181
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.1
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps31
question_number: 23
question_label: '23'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q181.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 163 / book p. 154)
has_diagram: false
---

## Problem

Identify the critical points and find the maximum value and minimum value on the given interval:
$$H(t) = \cos t; \qquad I = [0,8\pi]$$

## Hint

$H'(t) = -\sin t$ vanishes at every multiple of $\pi$.

## Solution

$$H'(t) = -\sin t = 0 \iff t = k\pi, \quad k = 0,1,\ldots,8.$$

All these points lie in $[0,8\pi]$. Since

$$H(k\pi) = (-1)^k,$$

the values are $1$ at even multiples of $\pi$ and $-1$ at odd ones.

$$\boxed{\text{Maximum } 1 \text{ at } t = 0,2\pi,4\pi,6\pi,8\pi; \quad \text{minimum } -1 \text{ at } t = \pi,3\pi,5\pi,7\pi}$$

Critical points: $t = k\pi$ for $k = 0,1,\ldots,8$.
