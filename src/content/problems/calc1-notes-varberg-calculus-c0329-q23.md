---
id: "calc1-notes-varberg-calculus-c0329-q23"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 33
question_label: "6.1 Exercise 33"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q23.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 333)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

An object moves along a line so that its velocity at time $t$ is $v(t) = 3t^2 - 24t + 36$ feet per second. Find the displacement and total distance traveled by the object for $-1 \le t \le 9$.

## Hint

Displacement is $\int v\,dt$; total distance is $\int |v|\,dt$, splitting at the zeros $t = 2$ and $t = 6$.

## Solution

$v(t) = 3(t-2)(t-6)$, so $v \ge 0$ on $[-1,2]$, $v \le 0$ on $[2,6]$, and $v \ge 0$ on $[6,9]$. With $s(t) = t^3 - 12t^2 + 36t$,

Displacement:
$$s(9) - s(-1) = 81 - (-49) = \boxed{130} \text{ ft}.$$

Total distance:
$$\int_{-1}^{9}|v|\,dt = (s(2) - s(-1)) + (s(2) - s(6)) + (s(9) - s(6)) = 81 + 32 + 81 = \boxed{194} \text{ ft},$$
where $s(2) = 32$, $s(6) = 0$, $s(9) = 81$, $s(-1) = -49$.
