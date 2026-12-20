---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q838
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 38
question_label: '38'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q838.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 390 / book p. 381)
has_diagram: false
---
## Problem

A certain radioactive substance has a half-life of 10 years. How long will it take for 100 grams to decay to 1 gram?

## Hint

Model $A(t) = 100\left(\frac{1}{2}\right)^{t/10}$ and solve $A(t) = 1$.

## Solution

With half-life 10 years, $A(t) = 100\left(\frac{1}{2}\right)^{t/10}$ grams. Setting $A(t) = 1$:
$$\left(\frac{1}{2}\right)^{t/10} = \frac{1}{100} \Rightarrow \frac{t}{10}\ln\frac{1}{2} = -\ln 100 \Rightarrow t = 10\cdot\frac{\ln 100}{\ln 2} \approx 66.4\ \text{years}.$$
