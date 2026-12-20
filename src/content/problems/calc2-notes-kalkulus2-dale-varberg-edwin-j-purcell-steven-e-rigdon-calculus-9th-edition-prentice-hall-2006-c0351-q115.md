---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q115
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q115.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

Cesium 137 and strontium 90 are two radioactive chemicals that were released at the Chernobyl nuclear reactor in April 1986. The half-life of cesium 137 is 30.22 years, and that of strontium 90 is 28.8 years. In what year will the amount of cesium 137 be equal to 1% of what was released? Answer this question for strontium 90.

## Hint

Solve $0.01 = 2^{-t/T}$ as $t = T\log_2 100$ for each half-life, then add to 1986.

## Solution

For a half-life $T$, the fraction left after $t$ years is $2^{-t/T}$. Setting this equal to $0.01$,
$$2^{-t/T} = 10^{-2} \implies t = T\log_2 100 \approx 6.6439\,T.$$
Cesium 137 ($T = 30.22$): $t \approx 200.8$ years, and $1986 + 200.8 = 2186.8$, so the year 2186.

Strontium 90 ($T = 28.8$): $t \approx 191.3$ years, and $1986 + 191.3 = 2177.3$, so the year 2177.
