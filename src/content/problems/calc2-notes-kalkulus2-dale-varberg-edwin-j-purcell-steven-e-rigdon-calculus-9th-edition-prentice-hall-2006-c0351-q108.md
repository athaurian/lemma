---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q108
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 8
question_label: '8'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q108.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

The population of the United States was 3.9 million in 1790 and 178 million in 1960. If the rate of growth is assumed proportional to the number present, what estimate would you give for the population in 2000? (Compare your answer with the actual 2000 population, which was 275 million.)

## Hint

Fit $P(t) = 3.9e^{kt}$ (in millions) to the 1960 datum, then evaluate 210 years after 1790.

## Solution

Let $P(t) = 3.9e^{kt}$ in millions, with $t$ years after 1790. From 1960 ($t = 170$),
$$178 = 3.9e^{170k} \implies k = \frac{1}{170}\ln\frac{178}{3.9} \approx 0.022475.$$
Then for 2000 ($t = 210$),
$$P(210) = 3.9e^{210k} = 3.9\left(\frac{178}{3.9}\right)^{210/170} \approx 437 \text{ million}.$$
This is far above the actual 275 million, so the assumption of unrestrained proportional growth overestimates the population.
