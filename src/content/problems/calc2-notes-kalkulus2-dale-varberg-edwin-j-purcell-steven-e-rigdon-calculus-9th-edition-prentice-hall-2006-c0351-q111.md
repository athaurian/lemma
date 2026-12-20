---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q111
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 11
question_label: '11'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q111.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

A population is growing at a rate proportional to its size. After 5 years, the population size was 164,000. After 12 years, the population size was 235,000. What was the original population size?

## Hint

Write $P(t) = P_0e^{kt}$, divide the two given values to get $k$, then back up 5 years to $t = 0$.

## Solution

Let $P(t) = P_0e^{kt}$. The data give
$$P(5) = P_0e^{5k} = 164{,}000, \qquad P(12) = P_0e^{12k} = 235{,}000.$$
Dividing the second equation by the first,
$$e^{7k} = \frac{235}{164} \implies k = \frac{1}{7}\ln\frac{235}{164} \approx 0.05139.$$
Then
$$P_0 = 164{,}000\,e^{-5k} = 164{,}000\left(\frac{164}{235}\right)^{5/7} \approx 126{,}840.$$
The original population was about $126{,}840$.
