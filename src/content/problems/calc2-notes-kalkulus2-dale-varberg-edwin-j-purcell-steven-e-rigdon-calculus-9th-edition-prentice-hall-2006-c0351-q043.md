---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q043
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 43
question_label: '43'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q043.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

43. The magnitude $M$ of an earthquake on the **Richter scale** is

$$M = 0.67\log_{10}(0.37E) + 1.46$$

where $E$ is the energy of the earthquake in kilowatt-hours. Find the energy of an earthquake of magnitude 7. Of magnitude 8.

## Hint

Solve the equation for $E$ by isolating the logarithm, then converting to exponential form.

## Solution

Solve for $E$:

$$M - 1.46 = 0.67\log_{10}(0.37E) \iff \log_{10}(0.37E) = \frac{M - 1.46}{0.67} \iff E = \frac{10^{(M-1.46)/0.67}}{0.37}.$$

For $M = 7$:

$$E = \frac{10^{5.54/0.67}}{0.37} = \frac{10^{8.268657}}{0.37} \approx 5.017 \times 10^8 \text{ kWh}.$$

For $M = 8$:

$$E = \frac{10^{6.54/0.67}}{0.37} = \frac{10^{9.761194}}{0.37} \approx 1.560 \times 10^{10} \text{ kWh}.$$

Each step of one magnitude multiplies the energy by $10^{1/0.67} \approx 31.1$.
