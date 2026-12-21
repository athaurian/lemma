---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.11 (Computed Tomography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1011"
question_number: 10
question_label: "T2"
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q40.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 638 / book p. 624)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Given the set of equations
$$a_kx + b_ky = c_k$$
for $k = 1, 2, 3, \ldots, n$ (with $n > 2$), let us consider the following least squares algorithm for obtaining an approximate solution $(x^*, y^*)$ to the system. Given a point $(\alpha, \beta)$ and the line $a_ix + b_iy = c_i$, the distance from this point to the line is given by
$$\frac{|a_i\alpha + b_i\beta - c_i|}{\sqrt{a_i^2 + b_i^2}}.$$
If we define a function $f(x, y)$ by
$$f(x, y) = \sum_{i=1}^{n}\frac{(a_ix + b_iy - c_i)^2}{a_i^2 + b_i^2}$$
and then determine the point $(x^*, y^*)$ that minimizes this function, we will determine the point that is closest to each of these lines in a summed least squares sense. Show that $x^*$ and $y^*$ are solutions to the system
$$\left(\sum_{i=1}^{n}\frac{a_i^2}{a_i^2 + b_i^2}\right)x^* + \left(\sum_{i=1}^{n}\frac{a_ib_i}{a_i^2 + b_i^2}\right)y^* = \sum_{i=1}^{n}\frac{a_ic_i}{a_i^2 + b_i^2}$$
and
$$\left(\sum_{i=1}^{n}\frac{a_ib_i}{a_i^2 + b_i^2}\right)x^* + \left(\sum_{i=1}^{n}\frac{b_i^2}{a_i^2 + b_i^2}\right)y^* = \sum_{i=1}^{n}\frac{b_ic_i}{a_i^2 + b_i^2}.$$
Apply this algorithm to the system
$$x + y = 2, \quad x - 2y = -2, \quad 3x - y = 3$$
and compare your results to those in this section.

## Hint

A differentiable function has a minimum where both partial derivatives vanish. Compute $\partial f/\partial x$ and $\partial f/\partial y$ and set them to zero.

## Solution

**Derivation.** Differentiating
$$f(x, y) = \sum_{i=1}^{n}\frac{(a_ix + b_iy - c_i)^2}{a_i^2 + b_i^2}$$
gives
$$\frac{\partial f}{\partial x} = 2\sum_{i=1}^{n}\frac{a_i(a_ix + b_iy - c_i)}{a_i^2 + b_i^2}, \qquad \frac{\partial f}{\partial y} = 2\sum_{i=1}^{n}\frac{b_i(a_ix + b_iy - c_i)}{a_i^2 + b_i^2}.$$
Setting both to zero and collecting the $x$ and $y$ terms:
$$\left(\sum_{i=1}^{n}\frac{a_i^2}{a_i^2 + b_i^2}\right)x + \left(\sum_{i=1}^{n}\frac{a_ib_i}{a_i^2 + b_i^2}\right)y = \sum_{i=1}^{n}\frac{a_ic_i}{a_i^2 + b_i^2},$$
$$\left(\sum_{i=1}^{n}\frac{a_ib_i}{a_i^2 + b_i^2}\right)x + \left(\sum_{i=1}^{n}\frac{b_i^2}{a_i^2 + b_i^2}\right)y = \sum_{i=1}^{n}\frac{b_ic_i}{a_i^2 + b_i^2}.$$
Because $f$ is a sum of squares with a positive definite coefficient matrix, this critical point is the minimum, so its solution is $(x^*, y^*)$.

**Application.** For the three lines, $(a_i, b_i, c_i)$ are $(1,1,2)$, $(1,-2,-2)$, $(3,-1,3)$, and $a_i^2 + b_i^2$ are $2$, $5$, $10$. The coefficients are
$$\sum\frac{a_i^2}{a_i^2+b_i^2} = \frac{1}{2} + \frac{1}{5} + \frac{9}{10} = \frac{8}{5}, \qquad \sum\frac{a_ib_i}{a_i^2+b_i^2} = \frac{1}{2} - \frac{2}{5} - \frac{3}{10} = -\frac{1}{5}, \qquad \sum\frac{b_i^2}{a_i^2+b_i^2} = \frac{1}{2} + \frac{4}{5} + \frac{1}{10} = \frac{7}{5},$$
$$\sum\frac{a_ic_i}{a_i^2+b_i^2} = 1 - \frac{2}{5} + \frac{9}{10} = \frac{3}{2}, \qquad \sum\frac{b_ic_i}{a_i^2+b_i^2} = 1 + \frac{4}{5} - \frac{3}{10} = \frac{3}{2}.$$
So
$$\frac{8}{5}x^* - \frac{1}{5}y^* = \frac{3}{2}, \qquad -\frac{1}{5}x^* + \frac{7}{5}y^* = \frac{3}{2},$$
or, after multiplying by $10$,
$$16x^* - 2y^* = 15, \qquad -2x^* + 14y^* = 15.$$
Adding $7$ times the first equation to the second: $110x^* = 120$, so
$$x^* = \frac{12}{11} \approx 1.0909, \qquad y^* = \frac{27}{22} \approx 1.2273.$$
The point $(12/11, 27/22)$ has coordinates that each appear in the ART limit cycle of Example 1: $12/11$ is the first coordinate of $\mathbf{x}_1^*$ and $27/22$ is the second coordinate of $\mathbf{x}_3^*$. The ART limit points are $(12/11, 10/11)$, $(46/55, 78/55)$, and $(31/22, 27/22)$, and the least squares point sits among them, closer to the limit cycle than the geometric-center estimate of Exercise T1.
