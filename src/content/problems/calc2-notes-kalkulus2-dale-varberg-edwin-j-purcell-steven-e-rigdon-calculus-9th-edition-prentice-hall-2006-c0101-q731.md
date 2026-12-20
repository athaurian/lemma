---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q731
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 31
question_label: '31'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q731.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

In Problems 19-32, find $dy/dx$.

31. $y = \sqrt[4]{1 + \cos(x^2 + 2x)}$

## Hint

Write the fourth root as a power and apply the Chain Rule twice, once for the root and once for $\cos(x^2 + 2x)$.

## Solution

Write $y = (1 + \cos(x^2 + 2x))^{1/4}$. By the Chain Rule,

$$\frac{dy}{dx} = \frac{1}{4}(1 + \cos(x^2 + 2x))^{-3/4}\left(-\sin(x^2 + 2x)\right)(2x + 2).$$

Since $2x + 2 = 2(x + 1)$,

$$\frac{dy}{dx} = -\frac{(x + 1)\sin(x^2 + 2x)}{2(1 + \cos(x^2 + 2x))^{3/4}}.$$
