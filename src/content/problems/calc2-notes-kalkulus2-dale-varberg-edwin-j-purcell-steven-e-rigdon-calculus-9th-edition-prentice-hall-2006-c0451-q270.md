---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q270"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 44
question_label: "9.2 Exercise 44"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q270.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 471)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

44. How large must $N$ be in order for $S_N = \sum_{k=1}^{N}(1/k)$ just to exceed 4? *Note:* Computer calculations show that for $S_N$ to exceed 20, $N = 272{,}400{,}600$, and for $S_N$ to exceed 100, $N \approx 1.5 \times 10^{43}$.

## Hint

Compute partial sums of the harmonic series until they pass $4$.

## Solution

The harmonic partial sums grow slowly. Direct computation gives

$$S_{30} = \sum_{k=1}^{30}\frac{1}{k} \approx 3.99499 < 4, \qquad S_{31} = S_{30} + \frac{1}{31} \approx 4.02725 > 4.$$

Since the terms are positive, $S_{31}$ is the first partial sum to exceed $4$, so $N = 31$.
