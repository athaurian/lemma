---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q119
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q119.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

An object is taken from an oven at 300°F and left to cool in a room at 75°F. If the temperature fell to 200°F in $\frac{1}{2}$ hour, what will it be after 3 hours?

## Hint

Newton's law: $T(t) = 75 + 225e^{-kt}$. Find $k$ from $T(\frac{1}{2}) = 200$, then evaluate at $t = 3$.

## Solution

Newton's Law of Cooling gives
$$T(t) = 75 + (300 - 75)e^{-kt} = 75 + 225e^{-kt}.$$
From $T\bigl(\tfrac{1}{2}\bigr) = 200$,
$$125 = 225e^{-k/2} \implies e^{-k/2} = \frac{5}{9} \implies k = -2\ln\frac{5}{9} \approx 1.1756.$$
Then
$$T(3) = 75 + 225e^{-3k} = 75 + 225\left(\frac{5}{9}\right)^{6} \approx 81.6\text{°F}.$$
