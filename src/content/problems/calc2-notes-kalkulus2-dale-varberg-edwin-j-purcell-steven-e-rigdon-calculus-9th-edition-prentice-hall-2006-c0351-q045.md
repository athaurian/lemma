---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q045
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 45
question_label: '45'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q045.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

45. In the equally tempered scale to which keyed instruments have been tuned since the days of J.S. Bach (1685-1750), the frequencies of successive notes $C, C\#, D, D\#, E, F, F\#, G, G\#, A, A\#, B, \overline{C}$ form a geometric sequence (progression), with $\overline{C}$ having twice the frequency of $C$ ($C\#$ is read $C$ sharp). What is the ratio $r$ between the frequencies of successive notes? If the frequency of $A$ is 440, find the frequency of $\overline{C}$.

## Hint

There are 12 equal steps from $C$ to $\overline{C}$, so $r^{12} = 2$.

## Solution

The 13 notes from $C$ to $\overline{C}$ form a geometric sequence with 12 steps and common ratio $r$. Since $\overline{C}$ has twice the frequency of $C$,

$$r^{12} = 2 \qquad r = 2^{1/12} \approx 1.059463.$$

$A$ is 9 steps above $C$ and 3 steps below $\overline{C}$, so with $A = 440$,

$$C = 440\,r^{-9} = 440 \cdot 2^{-3/4} \approx 261.626, \qquad \overline{C} = 440\,r^{3} = 440 \cdot 2^{1/4} \approx 523.251.$$

The frequency of $\overline{C}$ is about $523.25$ Hz (and $C$ is about $261.63$ Hz).
