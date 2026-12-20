---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q397"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 7
question_label: "10.4 Exercise 7"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q397.py"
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

7. $x = \frac{1}{s}$, $y = s$; $1 \le s < 10$

## Hint

Here $y$ is the parameter, so $x = 1/y$ directly. Note that the interval is half open, so one end of the curve is not attained.

## Solution

(a) The graph is the branch of the hyperbola $y = 1/x$ in the first quadrant. It starts at $(1, 1)$ for $s = 1$ and approaches $(1/10, 10)$ as $s \to 10$, but that endpoint is not reached because $s < 10$.

(b) Not closed: the interval is half open and its two ends, $(1, 1)$ and the limit point $(1/10, 10)$, are different. Simple: $s = y$ is recovered uniquely from $y$.

(c) Since $y = s$ and $x = 1/s$,
$$y = \frac{1}{x}, \qquad \frac{1}{10} < x \le 1,\ 1 \le y < 10.$$
