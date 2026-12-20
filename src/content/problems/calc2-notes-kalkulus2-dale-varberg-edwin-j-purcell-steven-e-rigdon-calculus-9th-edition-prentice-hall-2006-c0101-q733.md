---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q733
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 33
question_label: '33'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q733.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

33. If $s^2t + t^3 = 1$, find $ds/dt$ and $dt/ds$.

## Hint

The equation defines $s$ as a function of $t$ and also $t$ as a function of $s$. Differentiate implicitly once with respect to $t$ and once with respect to $s$.

## Solution

Treat $s$ as a function of $t$ and differentiate with respect to $t$:

$$2s\frac{ds}{dt}t + s^2 + 3t^2 = 0 \iff \frac{ds}{dt} = -\frac{s^2 + 3t^2}{2st}.$$

Treat $t$ as a function of $s$ and differentiate with respect to $s$:

$$2st + s^2\frac{dt}{ds} + 3t^2\frac{dt}{ds} = 0 \iff \frac{dt}{ds} = -\frac{2st}{s^2 + 3t^2}.$$

The two results are reciprocals, as expected: $\dfrac{ds}{dt}\cdot\dfrac{dt}{ds} = 1$ wherever both derivatives exist.
