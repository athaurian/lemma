---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q104
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 4
question_label: '4'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q104.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

In Problems 1-4, solve the given differential equation subject to the given condition. Note that $y(a)$ denotes the value of $y$ at $t = a$.

4. $\frac{dy}{dt} = -0.003y$, $y(-2) = 3$

## Hint

Solve $y = Ke^{-0.003t}$ and use $y(-2) = 3$ to find $K$.

## Solution

The general solution of $y' = -0.003y$ is
$$y = Ke^{-0.003t}.$$
The condition $y(-2) = 3$ gives $3 = Ke^{0.006}$, so $K = 3e^{-0.006}$ and
$$y = 3e^{-0.003(t+2)}.$$
Check: $y(-2) = 3$ and $y' = -0.003y$.
