---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q79"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 29
question_label: "29"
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

$$\langle \mathbf{u}, \mathbf{v} \rangle = \frac{1}{4}u_1v_1 + \frac{1}{16}u_2v_2$$

## Hint

The unit circle is the set of points $\mathbf{u} = (x, y)$ with $\langle \mathbf{u}, \mathbf{u} \rangle = 1$, which here is the ellipse $\frac{x^2}{4} + \frac{y^2}{16} = 1$.

## Solution

For $\mathbf{u} = (x, y)$,

$$\|\mathbf{u}\|^2 = \langle \mathbf{u}, \mathbf{u} \rangle = \frac{1}{4}x^2 + \frac{1}{16}y^2.$$

The unit circle is the set of points with $\|\mathbf{u}\| = 1$, so

$$\frac{x^2}{4} + \frac{y^2}{16} = 1.$$

This is an ellipse centered at the origin with $x$-intercepts $(\pm 2, 0)$ and $y$-intercepts $(0, \pm 4)$. Its $x$-semi-axis has length $2$ and its $y$-semi-axis has length $4$, so it is elongated vertically. To sketch it, draw the ellipse through those four intercept points, widest horizontally at $y = 0$ and tallest vertically at $x = 0$.
