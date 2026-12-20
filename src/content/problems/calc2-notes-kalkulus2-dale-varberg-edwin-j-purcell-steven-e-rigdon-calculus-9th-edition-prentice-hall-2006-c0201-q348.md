---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q348"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 30
question_label: "4.2 Exercise 30"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q348.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-30, an object's velocity function is graphed. Use this graph to determine the object's position at times $t = 20, 40, 60, 80, 100$, and $120$ assuming the object is at the origin at time $t = 0$.

The graph rises from $(0,0)$ to $(20,2)$, stays at $v = 2$ until $t = 40$, then decreases linearly, crossing $v = 0$ at $t = 60$ and reaching $v = -4$ at $t = 100$ (continuing along the same line).

## Hint

Add the areas piece by piece, counting area below the axis as negative.

## Solution

The velocity is
$$v(t) = \begin{cases} t/10, & 0 \le t \le 20, \\ 2, & 20 \le t \le 40, \\ 6 - t/10, & t \ge 40. \end{cases}$$
Integrating piecewise:
$$s(20) = 20,\quad s(40) = 60,$$
and for $t \ge 40$, $s(t) = 60 + \int_{40}^t (6 - u/10)\,du = 60 + 6(t-40) - \frac{t^2 - 1600}{20}$:
$$s(60) = 80,\quad s(80) = 60,\quad s(100) = 0,\quad s(120) = -100.$$
