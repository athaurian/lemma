---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q121
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 21
question_label: '21'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q121.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

An object initially at 26°C is placed in water having temperature 90°C. If the temperature of the object rises to 70°C in 5 minutes, what will be the temperature after 10 minutes?

## Hint

Newton's law with surrounding temperature $90$: $T(t) = 90 - 64e^{-kt}$. Find $k$ from $T(5) = 70$.

## Solution

The water is at $90$°C and the object starts at $26$°C, so
$$T(t) = 90 - 64e^{-kt}.$$
From $T(5) = 70$,
$$20 = 64e^{-5k} \implies e^{-5k} = \frac{5}{16} \implies k = -\frac{1}{5}\ln\frac{5}{16} \approx 0.2326.$$
Then
$$T(10) = 90 - 64e^{-10k} = 90 - 64\left(\frac{5}{16}\right)^{2} = 90 - 6.25 = 83.75\text{°C}.$$
