---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q123
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 23
question_label: '23'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q123.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

A dead body is found at 10 P.M. to have temperature 82°F. One hour later the temperature was 76°F. The temperature of the room was a constant 70°F. Assuming that the temperature of the body was 98.6°F when it was alive, estimate the time of death.

## Hint

Let $t$ be hours after 10 P.M. and write $T(t) = 70 + 12e^{-kt}$. Use $T(1) = 76$ to get $k$, then solve $T(-s) = 98.6$.

## Solution

Measure $t$ in hours after 10 P.M. Newton's law with room temperature $70$ gives
$$T(t) = 70 + (82 - 70)e^{-kt} = 70 + 12e^{-kt}.$$
From $T(1) = 76$,
$$6 = 12e^{-k} \implies e^{-k} = \frac{1}{2} \implies k = \ln 2.$$
Let $s$ be the number of hours before 10 P.M. at which the body died, so $T(-s) = 98.6$:
$$98.6 = 70 + 12e^{ks} \implies e^{ks} = \frac{28.6}{12} \implies s = \frac{\ln(28.6/12)}{\ln 2} \approx 1.253.$$
That is about 1 hour 15 minutes before 10 P.M., so the time of death was about 8:45 P.M.
