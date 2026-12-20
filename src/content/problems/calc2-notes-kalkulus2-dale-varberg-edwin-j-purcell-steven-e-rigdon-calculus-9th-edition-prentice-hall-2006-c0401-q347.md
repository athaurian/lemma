---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q347"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 47
question_label: "7.5 Exercise 47"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 420)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Without solving the logistic equation or referring to its solution, explain how you know that if $y_0 < L$, then the population size is increasing.

## Hint

Check the sign of $y' = ky(L-y)$ for $0 < y < L$, and argue that the solution cannot leave the interval $(0, L)$.

## Solution

For the logistic equation $y' = ky(L-y)$ with $k>0$: if $0 < y < L$, then $y>0$ and $L-y>0$, hence

$$y' = ky(L-y) > 0.$$

If $y_0 < L$ (and $y_0 > 0$), the solution can never reach $y = L$: $y \equiv L$ is a solution, and two solution curves cannot cross by uniqueness. Therefore $0 < y(t) < L$ for all $t$, so $y'(t) > 0$ and the population size is strictly increasing.

$$\boxed{0 < y(t) < L \;\Rightarrow\; y'(t) > 0}$$
