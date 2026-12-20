---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q604
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 4
question_label: '4'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q604.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

In Problems 1-8, find $d^3y/dx^3$.

$y = (3 - 5x)^5$

## Hint

Use the chain rule, and remember that the derivative of the inner function $3 - 5x$ is $-5$.

## Solution

$$y' = 5(3 - 5x)^4 \cdot (-5) = -25(3 - 5x)^4$$

$$y'' = -100(3 - 5x)^3 \cdot (-5) = 500(3 - 5x)^3$$

$$y''' = 1500(3 - 5x)^2 \cdot (-5) = -7500(3 - 5x)^2$$

Therefore $\dfrac{d^3y}{dx^3} = -7500(3 - 5x)^2$.
