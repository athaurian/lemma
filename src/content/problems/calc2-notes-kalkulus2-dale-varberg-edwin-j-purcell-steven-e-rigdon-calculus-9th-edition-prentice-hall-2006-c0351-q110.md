---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q110
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 10
question_label: '10'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q110.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

Determine the proportionality constant $k$ in $dy/dt = ky$ for Problem 9. Then use $y = 4.5e^{kt}$ to find the population after 100 years.

## Hint

Match $1.032A$ with $Ae^{k}$ to get $k = \ln 1.032$.

## Solution

Problem 9 says the population is multiplied by $1.032$ each year, so $e^k = 1.032$ and
$$k = \ln 1.032 \approx 0.0314987.$$
Therefore
$$y(100) = 4.5e^{100\ln 1.032} = 4.5 \cdot 1.032^{100} \approx 105.0 \text{ million},$$
the same value found in Problem 9.
