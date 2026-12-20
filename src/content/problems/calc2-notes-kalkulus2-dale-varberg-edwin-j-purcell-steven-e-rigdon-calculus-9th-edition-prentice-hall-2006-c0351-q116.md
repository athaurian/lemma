---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q116
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q116.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

An unknown amount of a radioactive substance is being studied. After two days, the mass is 15.231 grams. After eight days, the mass is 9.086 grams. How much was there initially? What is the half-life of this substance?

## Hint

Write $m(t) = m_0e^{-kt}$ and divide $m(2)$ by $m(8)$ to get $k$.

## Solution

Let $m(t) = m_0e^{-kt}$. Then
$$\frac{m(2)}{m(8)} = e^{6k} = \frac{15.231}{9.086},$$
so
$$k = \frac{1}{6}\ln\frac{15.231}{9.086} \approx 0.0861.$$
The initial mass is
$$m_0 = m(2)e^{2k} = 15.231 \cdot e^{0.1722} \approx 18.09 \text{ grams}.$$
The half-life is
$$T = \frac{\ln 2}{k} \approx 8.05 \text{ days}.$$
