---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1050
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 50
question_label: '50'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1050.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

50. The region bounded by $y = \sinh x$, $y = 0$, $x = 0$, and $x = \ln 10$ is revolved about the $x$-axis. Find the volume of the resulting solid.

## Hint

Disks: $V = \pi\int_0^{\ln 10}\sinh^2 x\,dx$ with $\sinh^2 x = (\cosh 2x - 1)/2$.

## Solution

$$V = \pi\int_0^{\ln 10}\sinh^2 x\,dx = \pi\int_0^{\ln 10}\frac{\cosh 2x - 1}{2}\,dx = \pi\left[\frac{\sinh 2x}{4} - \frac{x}{2}\right]_0^{\ln 10}.$$
Since $\sinh(2\ln 10) = \frac{9999}{200}$, $V = \pi\left(\frac{9999}{800} - \frac{\ln 10}{2}\right) \approx 35.678$.
