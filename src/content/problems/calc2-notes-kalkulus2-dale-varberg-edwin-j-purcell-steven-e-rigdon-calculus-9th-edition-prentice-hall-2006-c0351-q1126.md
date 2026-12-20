---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1126
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.1'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps71
question_number: 26
question_label: '26'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1126.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 395 / book p. 386)
has_diagram: false
---
## Problem

In Problems 1-54, perform the indicated integrations.

26. $\int_0^{\pi/6} 2^{\cos x}\sin x\,dx$

## Hint

Substitute $u = \cos x$, $du = -\sin x\,dx$.

## Solution

Let $u = \cos x$; when $x = 0$, $u = 1$, and when $x = \pi/6$, $u = \sqrt{3}/2$:
$$\int_0^{\pi/6} 2^{\cos x}\sin x\,dx = \int_{\sqrt{3}/2}^{1} 2^u\,du = \frac{2 - 2^{\sqrt{3}/2}}{\ln 2}.$$
