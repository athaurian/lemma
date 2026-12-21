---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.3, Exercise Set 10.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es103"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 564 / book p. 550)"
rubric_files: []
has_diagram: false
---

## Problem

Consider the five points $(0, 0)$, $(.5, 1)$, $(1, 0)$, $(1.5, -1)$, and $(2, 0)$ on the graph of $y = \sin(\pi x)$.

(a) Use a natural spline to interpolate the data points $(0, 0)$, $(.5, 1)$, and $(1, 0)$.

(b) Use a natural spline to interpolate the data points $(.5, 1)$, $(1, 0)$, and $(1.5, -1)$.

(c) Explain the unusual nature of your result in part (b).

## Hint

For three points with $h = .5$ the natural spline has $M_1 = M_3 = 0$ and a single equation $4M_2 = 6(y_1 - 2y_2 + y_3)/h^2$.

## Solution

(a) The spacing is $h = .5$ and the natural spline has $M_1 = M_3 = 0$. The single equation is
$$4M_2 = \frac{6(0 - 2 + 0)}{.25} = -48, \qquad M_2 = -12.$$
Then on $[0, .5]$,
$$a_1 = \frac{M_2 - M_1}{6h} = -4, \quad b_1 = 0, \quad c_1 = \frac{1 - 0}{.5} - \frac{(M_2 + 2M_1)(.5)}{6} = 3, \quad d_1 = 0,$$
and on $[.5, 1]$,
$$a_2 = 4, \quad b_2 = -6, \quad c_2 = \frac{0 - 1}{.5} - \frac{(0 + 2M_2)(.5)}{6} = 0, \quad d_2 = 1.$$
So
$$S(x) = \begin{cases} -4x^3 + 3x, & 0 \le x \le .5, \\ 4(x-.5)^3 - 6(x-.5)^2 + 1, & .5 \le x \le 1. \end{cases}$$

(b) Now $y_1 = 1$, $y_2 = 0$, $y_3 = -1$ and $h = .5$, so
$$4M_2 = \frac{6(1 - 0 - 1)}{.25} = 0, \qquad M_2 = 0.$$
With all $M$'s zero, all $a_i$ and $b_i$ vanish, and $c_i = (y_{i+1} - y_i)/h = -2$ on both intervals. Hence
$$S(x) = 2 - 2x, \qquad .5 \le x \le 1.5,$$
a single straight line.

(c) The three data points in (b) are collinear, since they all satisfy $y = 2 - 2x$. A natural spline matches a straight line exactly, so the "interpolating cubic" degenerates to that line: the middle second difference is zero, giving $M_2 = 0$. The result is unusual only because a spline through three points of a sine arch usually curves.
