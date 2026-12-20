---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q044
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 44
question_label: '44'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q044.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

44. The loudness of sound is measured in decibels in honor of Alexander Graham Bell (1847-1922), inventor of the telephone. If the variation in pressure is $P$ pounds per square inch, then the loudness $L$ in decibels is

$$L = 20\log_{10}(121.3P)$$

Find the variation in pressure caused by music at 115 decibels.

## Hint

Set $L = 115$, divide by 20, and convert the logarithm to exponential form.

## Solution

$$115 = 20\log_{10}(121.3P) \iff \log_{10}(121.3P) = 5.75 \iff 121.3P = 10^{5.75}.$$

Since $10^{5.75} \approx 562341.33$,

$$P = \frac{10^{5.75}}{121.3} \approx 4635.95 \text{ psi}.$$
