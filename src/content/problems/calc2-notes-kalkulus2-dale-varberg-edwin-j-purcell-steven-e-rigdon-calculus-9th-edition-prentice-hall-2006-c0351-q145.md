---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q145
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 45
question_label: '45'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q145.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 363 / book p. 354)
has_diagram: false
---
## Problem

Assume that (1) world population continues to grow exponentially with growth constant \(k = 0.0132\), (2) it takes \(\frac{1}{2}\) acre of land to supply food for one person, and (3) there are 13,500,000 square miles of arable land in the world. How long will it be before the world reaches the maximum population? Note: There were 6.4 billion people in 2004 and 1 square mile is 640 acres.

## Hint

Convert the land to acres, divide by $\frac{1}{2}$ acre per person for the maximum population, then solve $6.4e^{0.0132t} = y_{\max}$.

## Solution

The arable land is
$$13{,}500{,}000 \times 640 = 8.64 \times 10^{9} \text{ acres}.$$
At $\frac{1}{2}$ acre per person, the maximum population is
$$y_{\max} = \frac{8.64 \times 10^{9}}{0.5} = 1.728 \times 10^{10} = 17.28 \text{ billion}.$$
With $y(t) = 6.4e^{0.0132t}$ (billions, $t$ years after 2004),
$$6.4e^{0.0132t} = 17.28 \implies e^{0.0132t} = 2.7 \implies t = \frac{\ln 2.7}{0.0132} \approx 75.25.$$
The maximum is reached about $75$ years after 2004, around the year 2079.
