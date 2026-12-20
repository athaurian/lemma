---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q121
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 21
question_label: '21'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q121.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 107 / book p. 98)"
has_diagram: false
---

## Problem

The rate of change of velocity with respect to time is called **acceleration**. Suppose that the velocity at time $t$ of a particle is given by $v(t) = 2t^2$. Find the instantaneous acceleration when $t = 1$ second.

## Hint

Acceleration is the limit of the difference quotient of $v(t)$. Expand $(t + h)^2$ before letting $h \to 0$.

## Solution

The acceleration is the instantaneous rate of change of $v(t) = 2t^2$:
$$\lim_{h \to 0} \frac{2(t + h)^2 - 2t^2}{h} = \lim_{h \to 0} (4t + 2h) = 4t.$$
At $t = 1$ second the acceleration is $4$ feet per second per second.
