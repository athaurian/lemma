---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q124"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 31
question_label: "3.9 Exercise 31"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q124.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 218)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A certain rocket, initially at rest, is shot straight up with an acceleration of $6t$ meters per second per second during the first 10 seconds after blast-off, after which the engine cuts out and the rocket is subject only to gravitational acceleration of $-10$ meters per second per second. How high will the rocket go?

## Hint

Integrate in two stages: powered flight for $0 \le t \le 10$, then coasting with $a = -10$ until $v = 0$.

## Solution

**Powered flight** ($0 \le t \le 10$): with $a = 6t$ and $v(0) = 0$,
$$v = 3t^2, \qquad s = t^3.$$
At $t = 10$: $v = 300$ m/s and $s = 1000$ m.

**Coasting** ($a = -10$): the rocket rises an additional distance $\Delta s = \frac{v^2}{2\cdot 10} = \frac{300^2}{20} = 4500$ m before stopping.

Total height:
$$\boxed{s = 1000 + 4500 = 5500 \text{ m}}.$$
