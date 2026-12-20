---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q147
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 47
question_label: '47'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q147.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 363 / book p. 354)
has_diagram: false
---
## Problem

Repeat Exercise 46 under the assumption that \(k\) will decrease by 0.0001 per year.

## Hint

Same steps as Problem 46 with $k(t) = 0.0132 - 0.0001t$.

## Solution

(a) $k(t) = 0.0132 - 0.0001t$.

(b) $\frac{dy}{dt} = (0.0132 - 0.0001t)y$.

(c) Integrating,
$$y(t) = 6.4e^{0.0132t - 0.00005t^2}.$$

(d) The graph rises from $y(0) = 6.4$ to a maximum at $t = 132$ and then falls, returning to $y = 6.4$ at $t = 264$.

(e) The maximum occurs when $k(t) = 0$, at $t = 132$ (the year 2136), with $y = 6.4e^{0.8712} \approx 15.29$ billion. The population drops below the 2004 level at $t = 264$ (the year 2268).
