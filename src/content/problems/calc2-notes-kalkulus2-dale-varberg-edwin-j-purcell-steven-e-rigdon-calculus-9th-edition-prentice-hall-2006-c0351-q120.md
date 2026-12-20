---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q120
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q120.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

A thermometer registered $-20$°C outside and then was brought into a house where the temperature was 24°C. After 5 minutes it registered 0°C. When will it register 20°C?

## Hint

Newton's law: $T(t) = 24 - 44e^{-kt}$. Find $k$ from $T(5) = 0$, then solve $T(t) = 20$.

## Solution

The room is at $24$°C and the thermometer starts at $-20$°C, so
$$T(t) = 24 - 44e^{-kt}.$$
From $T(5) = 0$,
$$24 = 44e^{-5k} \implies e^{-5k} = \frac{6}{11} \implies k = \frac{\ln(11/6)}{5} \approx 0.1212.$$
Now set $T(t) = 20$:
$$20 = 24 - 44e^{-kt} \implies e^{-kt} = \frac{1}{11} \implies t = \frac{\ln 11}{k} \approx 19.8 \text{ minutes}.$$
It registers $20$°C after about $19.8$ minutes.
