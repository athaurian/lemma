---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q174"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps151"
question_number: 10
question_label: "15.1 Exercise 10"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q174.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 787)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, solve each differential equation.

$y'' + 9y = 0$; $y = 3$, $y' = 3$ at $x = \pi/3$

## Hint

The general solution is $C_1\cos 3x + C_2\sin 3x$.

## Solution

The roots are $\pm 3i$, so $y = C_1\cos 3x + C_2\sin 3x$.

$y(\pi/3) = -C_1 = 3$, so $C_1 = -3$. Also $y' = -3C_1\sin 3x + 3C_2\cos 3x$, and $y'(\pi/3) = -3C_2 = 3$, so $C_2 = -1$. Hence
$$y = -3\cos 3x - \sin 3x.$$
