---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q105
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 5
question_label: '5'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q105.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

A bacterial population grows at a rate proportional to its size. Initially, it is 10,000, and after 10 days it is 20,000. What is the population after 25 days? See Example 2.

## Hint

Write $P(t) = P_0e^{kt}$, use the two given values to find $k$, then evaluate at $t = 25$.

## Solution

Because the growth rate is proportional to the size, $P(t) = P_0e^{kt}$ with $P_0 = 10{,}000$. From $P(10) = 20{,}000$,
$$20{,}000 = 10{,}000\,e^{10k} \implies e^{10k} = 2 \implies k = \frac{\ln 2}{10}.$$
Then
$$P(25) = 10{,}000\,e^{25\ln 2/10} = 10{,}000 \cdot 2^{5/2} = 40{,}000\sqrt{2} \approx 56{,}569.$$
The population is about $56{,}569$ after 25 days.
