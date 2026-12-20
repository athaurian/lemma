---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q395"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 5
question_label: "10.4 Exercise 5"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q395.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 543)"
rubric_files: []
has_diagram: false
---

## Problem

In each of Problems 1-20, a parametric representation of a curve is given.
(a) Graph the curve.
(b) Is the curve closed? Is it simple?
(c) Obtain the Cartesian equation of the curve by eliminating the parameter (see Examples 1-4).

5. $x = 4 - t$, $y = \sqrt{t}$; $0 \le t \le 4$

## Hint

Square the equation for $y$ and use $x = 4 - t$. Remember that $y = \sqrt{t}$ is never negative.

## Solution

(a) The graph is the arc of the parabola $x = 4 - y^2$ in the first quadrant, running from $(4, 0)$ at $t = 0$ to $(0, 2)$ at $t = 4$.

(b) Not closed: the endpoints $(4, 0)$ and $(0, 2)$ differ. Simple: $t = y^2$ is recovered uniquely from $y \ge 0$.

(c) From $x = 4 - t$ we get $t = 4 - x$, so
$$y = \sqrt{t} = \sqrt{4 - x},$$
that is $x = 4 - y^2$ with $0 \le y \le 2$ and $0 \le x \le 4$.
