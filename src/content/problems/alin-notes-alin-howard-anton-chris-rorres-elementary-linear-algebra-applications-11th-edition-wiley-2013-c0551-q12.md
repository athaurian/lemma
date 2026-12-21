---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.3, Exercise Set 10.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es103"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 564 / book p. 550)"
rubric_files: []
has_diagram: false
---

## Problem

The following five points
$$(0, 1), (1, 7), (2, 27), (3, 79), (4, 181)$$
lie on a single cubic curve.

(a) Which of the three types of cubic splines (natural, parabolic runout, or cubic runout) would agree exactly with the single cubic curve on which the five points lie?

(b) Determine the cubic spline you chose in part (a), and verify that it is a single cubic curve that interpolates the five points.

## Hint

For a cubic polynomial the second derivative is linear, and its values at equally spaced points satisfy $M_1 = 2M_2 - M_3$ and $M_n = 2M_{n-1} - M_{n-2}$. That is exactly the cubic runout condition.

## Solution

(a) The unique cubic through the points is found from the finite differences:

| Differences | Values |
| --- | --- |
| First | $6, 20, 52, 102$ |
| Second | $14, 32, 50$ |
| Third | $18$ |

Hence the cubic is $p(x) = 3x^3 - 2x^2 + 5x + 1$ (the leading coefficient is $18/6 = 3$, and the remaining coefficients follow from the points).

Its second derivative is $M(x) = p''(x) = 18x - 4$, so at the nodes $M_1 = -4$ and $M_2 = 14$. The natural spline would require $M_1 = M_5 = 0$, which fails, and the parabolic runout spline would require $M_1 = M_2$, which also fails. But the cubic runout conditions hold:
$$M_1 = 2M_2 - M_3 = 28 - 32 = -4, \qquad M_5 = 2M_4 - M_3 = 100 - 32 = 68,$$
because $M_3 = 32$, $M_4 = 50$, and $M_5 = 68$ from $M(x) = 18x - 4$. So the cubic runout spline agrees exactly with the single cubic.

(b) Solving the cubic runout system with $h = 1$ and right-hand side $6(14, 32, 50)$,
$$\begin{bmatrix} 6 & 0 & 0 \\ 1 & 4 & 1 \\ 0 & 0 & 6 \end{bmatrix} \begin{bmatrix} M_2 \\ M_3 \\ M_4 \end{bmatrix} = \begin{bmatrix} 84 \\ 192 \\ 300 \end{bmatrix}$$
gives $M_2 = 14$, $M_3 = 32$, $M_4 = 50$, and then $M_1 = -4$ and $M_5 = 68$, matching $p''$ above. Equations (14) give, on every interval,
$$a_i = \frac{M_{i+1} - M_i}{6} = 3, \qquad b_i = \frac{M_i}{2}, \qquad c_i = (y_{i+1} - y_i) - \frac{M_{i+1} + 2M_i}{6}, \qquad d_i = y_i,$$
and substituting $M_i = 18x_i - 4$ reproduces $p(x) = 3x^3 - 2x^2 + 5x + 1$ on each interval. Hence the spline is a single cubic through the five points.
