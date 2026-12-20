---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q103
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 3
question_label: '3'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q103.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

In Problems 1-4, solve the given differential equation subject to the given condition. Note that $y(a)$ denotes the value of $y$ at $t = a$.

3. $\frac{dy}{dt} = 0.005y$, $y(10) = 2$

## Hint

Solve $y = Ke^{0.005t}$ and use $y(10) = 2$ to find $K$.

## Solution

The general solution of $y' = 0.005y$ is
$$y = Ke^{0.005t}.$$
The condition $y(10) = 2$ gives $2 = Ke^{0.05}$, so $K = 2e^{-0.05}$ and
$$y = 2e^{0.005(t-10)}.$$
Check: $y(10) = 2$ and $y' = 0.005y$.
