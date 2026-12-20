---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q139
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 39
question_label: '39'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q139.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 363 / book p. 354)
has_diagram: false
---
## Problem

Consider a country with a population of 10 million in 1985, a growth rate of 1.2% per year, and immigration from other countries of 60,000 per year. Use the differential equation of Problem 38 to model this situation and predict the population in 2010. Take \(a = 0.012\).

## Hint

Work in millions: $P' = 0.012P + 0.06$ with $P(1985) = 10$. Apply the solution from Problem 38 with $b/a = 5$.

## Solution

Measure the population $P$ in millions and let $t$ be the year. Growth contributes $0.012P$ and immigration adds $60{,}000 = 0.06$ million per year, so
$$\frac{dP}{dt} = 0.012P + 0.06, \qquad P(1985) = 10.$$
By Problem 38 with $a = 0.012$ and $b/a = 5$,
$$P(t) = (10 + 5)e^{0.012(t-1985)} - 5 = 15e^{0.012(t-1985)} - 5.$$
In 2010, $t - 1985 = 25$:
$$P(2010) = 15e^{0.3} - 5 \approx 15.25 \text{ million}.$$
