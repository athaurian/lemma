---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.11 (Computed Tomography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1011"
question_number: 9
question_label: "T1"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q39.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 637 / book p. 623)"
rubric_files: []
has_diagram: false
---

## Problem

Given the set of equations
$$a_kx + b_ky = c_k$$
for $k = 1, 2, 3, \ldots, n$ (with $n > 2$), let us consider the following algorithm for obtaining an approximate solution to the system.

1. Solve all possible pairs of equations
$$a_ix + b_iy = c_i \quad \text{and} \quad a_jx + b_jy = c_j$$
for $i, j = 1, 2, 3, \ldots, n$ and $i < j$ for their unique solutions. This leads to
$$\frac{1}{2}n(n-1)$$
solutions, which we label as
$$(x_{ij}, y_{ij})$$
for $i, j = 1, 2, 3, \ldots, n$ and $i < j$.

2. Construct the geometric center of these points defined by
$$(x_C, y_C) = \left(\frac{2}{n(n-1)}\sum_{i=1}^{n-1}\sum_{j=i+1}^{n} x_{ij}, \frac{2}{n(n-1)}\sum_{i=1}^{n-1}\sum_{j=i+1}^{n} y_{ij}\right)$$
and use this as the approximate solution to the original system.

Use this algorithm to approximate the solution to the system
$$x + y = 2, \quad x - 2y = -2, \quad 3x - y = 3$$
and compare your results to those in this section.

## Hint

For $n = 3$ there are three pairs, so the center is the average of the three pairwise intersection points. Solve each $2 \times 2$ system exactly.

## Solution

The three equations are $x + y = 2$, $x - 2y = -2$, and $3x - y = 3$.

Pair $(1,2)$:
$$x + y = 2, \quad x - 2y = -2 \implies -3y = -4 \implies y = \frac{4}{3}, \quad x = \frac{2}{3}.$$
Pair $(1,3)$:
$$x + y = 2, \quad 3x - y = 3 \implies 4x = 5 \implies x = \frac{5}{4}, \quad y = \frac{3}{4}.$$
Pair $(2,3)$:
$$x - 2y = -2, \quad 3x - y = 3 \implies x = 2y - 2, \quad 5y = 9 \implies y = \frac{9}{5}, \quad x = \frac{8}{5}.$$
With $n = 3$ the weight is $2/(n(n-1)) = 1/3$, so
$$x_C = \frac{1}{3}\left(\frac{2}{3} + \frac{5}{4} + \frac{8}{5}\right) = \frac{211}{180} \approx 1.1722, \qquad y_C = \frac{1}{3}\left(\frac{4}{3} + \frac{3}{4} + \frac{9}{5}\right) = \frac{233}{180} \approx 1.2944.$$
The approximate solution is $(x_C, y_C) \approx (1.172, 1.294)$. This lies between the points of the ART limit cycle of Example 1, $(31/22, 27/22) \approx (1.409, 1.227)$, $(12/11, 10/11) \approx (1.091, .909)$, and $(46/55, 78/55) \approx (.836, 1.418)$, whose average is also about $(1.11, 1.18)$. The geometric center of all pairwise intersections is a one-step approximation, in the same spirit as the ART iterate but not identical to any of its limit points.
