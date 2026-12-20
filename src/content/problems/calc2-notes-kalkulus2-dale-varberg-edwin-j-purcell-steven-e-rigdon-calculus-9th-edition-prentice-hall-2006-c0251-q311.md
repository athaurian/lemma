---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q311"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 31
question_label: "5.1 Exercise 31"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q311.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

An object moves along a line so that its velocity at time $t$ is $v(t) = 3t^2 - 24t + 36$ feet per second. Find the displacement and total distance traveled by the object for $-1 \le t \le 9$.

## Hint

Displacement is the signed integral of velocity, total distance is the integral of $|v|$. Factor $v = 3(t-2)(t-6)$ to locate the sign changes.

## Solution

With position $s(t) = t^3-12t^2+36t$ and $v(t) = 3(t-2)(t-6)$, the velocity changes sign at $t = 2$ and $t = 6$.
$$s(-1) = -49,\quad s(2) = 32,\quad s(6) = 0,\quad s(9) = 81.$$
Displacement:
$$s(9)-s(-1) = 81-(-49) = \boxed{130\text{ ft}}.$$
Total distance:
$$|s(2)-s(-1)| + |s(6)-s(2)| + |s(9)-s(6)| = 81+32+81 = \boxed{194\text{ ft}}.$$
