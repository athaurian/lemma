---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q112
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 12
question_label: '12'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q112.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

The mass of a tumor grows at a rate proportional to its size. The first measurement of its size was 4.0 grams. Four months later its mass was 6.76 grams. How large was the tumor six months before the first measurement? If the instrument can detect tumors of mass 1 gram or greater, would the tumor have been detected at that time?

## Hint

Model $M(t) = 4.0e^{kt}$ with $t$ in months, find $k$ from $M(4) = 6.76$, then evaluate at $t = -6$.

## Solution

Take $t = 0$ at the first measurement, so $M(0) = 4.0$ and $M(t) = 4.0e^{kt}$. From $M(4) = 6.76$,
$$e^{4k} = \frac{6.76}{4.0} = 1.69 \implies k = \frac{\ln 1.69}{4} \approx 0.1312.$$
Six months before the first measurement,
$$M(-6) = 4.0e^{-6k} = 4.0(1.69)^{-3/2} \approx 1.82 \text{ grams}.$$
Since $1.82 \ge 1$, the tumor would have been detected at that time.
