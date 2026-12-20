---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q417
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 17
question_label: '17'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q417.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---

## Problem

In Problems 11-18, approximate each value.

17. $\cos(\sin(\tan^{-1} 2.001))$

## Hint

Work from the inside out: first $\tan^{-1} 2.001$, then its sine, then the cosine.

## Solution

Evaluate from the inside out. In radian mode,

$$\tan^{-1} 2.001 \approx 1.1073,$$

so

$$\sin(1.1073) \approx 0.8946,$$

and finally

$$\cos(0.8946) \approx 0.6259.$$

Therefore $\cos(\sin(\tan^{-1} 2.001)) \approx 0.6259$.
