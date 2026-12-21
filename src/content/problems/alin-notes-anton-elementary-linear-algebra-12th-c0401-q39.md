---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 39
question_label: "6 Supplementary Exercise 11"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 412 / book p. 398)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

11. a. As shown in Figure 3.2.6, the vectors $(k, 0, 0)$, $(0, k, 0)$, and $(0, 0, k)$ form the edges of a cube in $R^3$ with diagonal $(k, k, k)$. Similarly, the vectors
$$(k, 0, 0, \ldots, 0), \quad (0, k, 0, \ldots, 0), \quad \ldots, \quad (0, 0, 0, \ldots, k)$$
can be regarded as edges of a “cube” in $R^n$ with diagonal $(k, k, k, \ldots, k)$. Show that each of the above edges makes an angle of $\theta$ with the diagonal, where $\cos\theta = 1/\sqrt{n}$.

b. (Calculus required) What happens to the angle $\theta$ in part (a) as the dimension of $R^n$ approaches $\infty$?

## Hint

Compute the cosine as the dot product of an edge with the diagonal divided by the product of their lengths.

## Solution

**a.** An edge is $k\mathbf{e}_i$ (with $\mathbf{e}_i$ the $i$th standard unit vector) and the diagonal is $\mathbf{d} = (k, \ldots, k)$, so
$$\cos\theta = \frac{k\mathbf{e}_i \cdot \mathbf{d}}{\|k\mathbf{e}_i\|\|\mathbf{d}\|} = \frac{k^2}{k \cdot k\sqrt{n}} = \frac{1}{\sqrt{n}}.$$
The same value holds for every edge $i$, so all edges make the same angle $\theta$ with the diagonal.

**b.** As $n \to \infty$, $\cos\theta = 1/\sqrt{n} \to 0$, so
$$\theta = \arccos\frac{1}{\sqrt{n}} \to \frac{\pi}{2}.$$
The edges become asymptotically perpendicular to the diagonal.
