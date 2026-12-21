---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 367 / book p. 353)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 29–30, sketch the unit circle in $R^2$ using the given inner product.

$$\langle \mathbf{u}, \mathbf{v} \rangle = 2u_1v_1 + u_2v_2$$

## Hint

The unit circle is the set of points $\mathbf{u} = (x, y)$ with $\langle \mathbf{u}, \mathbf{u} \rangle = 1$, which here is the ellipse $2x^2 + y^2 = 1$.

## Solution

For $\mathbf{u} = (x, y)$,

$$\|\mathbf{u}\|^2 = \langle \mathbf{u}, \mathbf{u} \rangle = 2x^2 + y^2.$$

The unit circle is given by $\|\mathbf{u}\| = 1$, so

$$2x^2 + y^2 = 1, \qquad \text{that is, } \frac{x^2}{1/2} + y^2 = 1.$$

This is an ellipse centered at the origin with $x$-intercepts $(\pm \frac{1}{\sqrt{2}}, 0)$ and $y$-intercepts $(0, \pm 1)$. Its $x$-semi-axis has length $1/\sqrt{2} \approx 0.71$ and its $y$-semi-axis has length $1$, so it is flattened horizontally. Sketch the ellipse through those four intercept points, widest at $y = 0$.
