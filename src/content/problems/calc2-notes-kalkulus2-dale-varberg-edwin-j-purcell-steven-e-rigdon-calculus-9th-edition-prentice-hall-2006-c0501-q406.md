---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q406"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 16
question_label: "10.4 Exercise 16"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q406.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In each of Problems 1-20, a parametric representation of a curve is given.
(a) Graph the curve.
(b) Is the curve closed? Is it simple?
(c) Obtain the Cartesian equation of the curve by eliminating the parameter (see Examples 1-4).

16. $x = 2\cos^2 r$, $y = 3\sin^2 r$; $0 \le r \le 2\pi$

## Hint

Add $x/2$ and $y/3$ and use $\cos^2 r + \sin^2 r = 1$. Both coordinates are nonnegative, and the point retraces itself.

## Solution

(a) The graph is the segment of the line $\frac{x}{2} + \frac{y}{3} = 1$ from $(2, 0)$ to $(0, 3)$, traversed back and forth. For instance, $r$ and $\pi - r$ give the same point.

(b) Closed: at $r = 0$ and $r = 2\pi$ the point is $(2, 0)$. Not simple: each interior point of the segment is traced several times (four times, since $\cos^2 r$ and $\sin^2 r$ each take most values twice per period and the pair repeats after $\pi$).

(c) Adding the two equations,
$$\frac{x}{2} + \frac{y}{3} = \cos^2 r + \sin^2 r = 1,$$
with $0 \le x \le 2$ and $0 \le y \le 3$.
