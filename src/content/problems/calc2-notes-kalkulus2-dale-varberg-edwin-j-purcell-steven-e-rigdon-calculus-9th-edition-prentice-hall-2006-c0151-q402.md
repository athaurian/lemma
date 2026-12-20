---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q402
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 36
question_label: '36'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q402.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

Find the linear approximation to the curve $y = (x-1)^5 + 3$ at its point of inflection. Graph both the function and its linear approximation in the neighborhood of the inflection point.

## Hint

The inflection point is where $y'' = 20(x-1)^3 = 0$, at $x = 1$. The linear approximation there uses the value and the slope of the curve at that point.

## Solution

$$y' = 5(x-1)^4, \qquad y'' = 20(x-1)^3.$$
$y'' = 0$ only at $x = 1$, and $y''$ changes sign there (negative for $x<1$, positive for $x>1$), so $(1,3)$ is the inflection point.

At $x = 1$: $y(1) = 3$ and $y'(1) = 0$, so the linear approximation is the constant
$$L(x) = y(1) + y'(1)(x-1) = 3,$$
a horizontal line.

Graphs: near $x=1$ the curve is extremely flat (fifth-order contact), hugging the line $y=3$. Since $(x-1)^5$ is negative for $x<1$ and positive for $x>1$, the curve lies below the line just to the left of $1$ and above it just to the right, crossing the line at the inflection point with an S-shape (concave down, then up).

$$\boxed{L(x) = 3}$$
