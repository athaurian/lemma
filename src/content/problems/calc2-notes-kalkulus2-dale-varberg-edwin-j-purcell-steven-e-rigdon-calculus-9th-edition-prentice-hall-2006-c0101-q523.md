---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q523
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 23
question_label: '23'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q523.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 21-28, find the indicated derivative.

$$D_t\left(\dfrac{3t - 2}{t + 5}\right)^{3}$$

## Hint

Apply the Chain Rule with outer power $3$, then the quotient rule inside.

## Solution

Write $y = u^{3}$ with $u = \dfrac{3t - 2}{t + 5}$. Then

$$D_t y = 3u^{2}\cdot \dfrac{du}{dt}.$$

By the quotient rule,

$$\dfrac{du}{dt} = \dfrac{3(t + 5) - (3t - 2)}{(t + 5)^{2}} = \dfrac{17}{(t + 5)^{2}}.$$

Therefore

$$D_t y = 3\left(\dfrac{3t - 2}{t + 5}\right)^{2}\cdot \dfrac{17}{(t + 5)^{2}} = \dfrac{51(3t - 2)^{2}}{(t + 5)^{4}}.$$
