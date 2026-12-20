---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q122
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q122.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

A batch of brownies is taken from a 350°F oven and placed in a refrigerator at 40°F and left to cool. After 15 minutes, the brownies have cooled to 250°F. When will the temperature of the brownies be 110°F?

## Hint

Newton's law: $T(t) = 40 + 310e^{-kt}$. Find $k$ from $T(15) = 250$, then solve $T(t) = 110$.

## Solution

With the refrigerator at $40$°F and the brownies starting at $350$°F,
$$T(t) = 40 + 310e^{-kt}.$$
From $T(15) = 250$,
$$210 = 310e^{-15k} \implies e^{-15k} = \frac{21}{31} \implies k = \frac{1}{15}\ln\frac{31}{21} \approx 0.02596.$$
Set $T(t) = 110$:
$$70 = 310e^{-kt} \implies e^{-kt} = \frac{7}{31} \implies t = \frac{\ln(31/7)}{k} \approx 57.3 \text{ minutes}.$$
