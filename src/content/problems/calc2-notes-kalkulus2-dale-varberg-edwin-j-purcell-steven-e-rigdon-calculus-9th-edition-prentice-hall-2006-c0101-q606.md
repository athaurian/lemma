---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q606
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 6
question_label: '6'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q606.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

In Problems 1-8, find $d^3y/dx^3$.

$y = \sin(x^3)$

## Hint

Use the chain rule first, then the product rule combined with the chain rule.

## Solution

$$y' = 3x^2\cos(x^3)$$

Differentiate the product $3x^2 \cdot \cos(x^3)$:

$$y'' = 6x\cos(x^3) - 3x^2 \cdot 3x^2\sin(x^3) = 6x\cos(x^3) - 9x^4\sin(x^3)$$

Differentiate each term:

$$y''' = 6\cos(x^3) - 18x^3\sin(x^3) - 36x^3\sin(x^3) - 27x^6\cos(x^3)$$

Collecting terms:

$$y''' = (6 - 27x^6)\cos(x^3) - 54x^3\sin(x^3)$$
