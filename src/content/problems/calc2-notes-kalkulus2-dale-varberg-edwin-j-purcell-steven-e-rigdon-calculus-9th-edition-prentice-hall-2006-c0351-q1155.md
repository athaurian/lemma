---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1155
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.1'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps71
question_number: 55
question_label: '55'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1155.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 395 / book p. 386)
has_diagram: false
---
## Problem

55. Find the length of the curve $y = \ln(\cos x)$ between $x = 0$ and $x = \pi/4$.

## Hint

Use $L = \int_0^{\pi/4}\sqrt{1 + (y')^2}\,dx$ with $y' = -\tan x$.

## Solution

Here $y' = -\tan x$, so
$$L = \int_0^{\pi/4}\sqrt{1 + \tan^2 x}\,dx = \int_0^{\pi/4}\sec x\,dx = \left[\ln|\sec x + \tan x|\right]_0^{\pi/4} = \ln(1 + \sqrt{2}).$$
