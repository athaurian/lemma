---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q127
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 27
question_label: '27'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q127.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

How long does it take money to double in value for the specified interest rate?

(a) 6% compounded monthly

(b) 6% compounded continuously

## Hint

Solve $(1 + 0.06/12)^{12t} = 2$ and $e^{0.06t} = 2$.

## Solution

(a) Monthly: $\left(1 + \frac{0.06}{12}\right)^{12t} = 2$, so
$$t = \frac{\ln 2}{12\ln 1.005} \approx 11.58 \text{ years}.$$

(b) Continuously: $e^{0.06t} = 2$, so
$$t = \frac{\ln 2}{0.06} \approx 11.55 \text{ years}.$$
