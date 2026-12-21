---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q81.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 368 / book p. 354)"
rubric_files: []
has_diagram: true
---

## Problem

In Exercises 31–32, find a weighted Euclidean inner product on $R^2$ for which the "unit circle" is the ellipse shown in the accompanying figure.

![Ellipse with x-intercepts at plus or minus 3 and y-intercepts at plus or minus 1](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q81-fig1.svg)

## Hint

The unit circle of $\langle \mathbf{u}, \mathbf{v} \rangle = w_1u_1v_1 + w_2u_2v_2$ is $w_1x^2 + w_2y^2 = 1$. Match its intercepts with those of the ellipse.

## Solution

The ellipse has $x$-intercepts $(\pm 3, 0)$ and $y$-intercepts $(0, \pm 1)$, so its equation is

$$\frac{x^2}{9} + y^2 = 1.$$

For the weighted inner product $\langle \mathbf{u}, \mathbf{v} \rangle = w_1u_1v_1 + w_2u_2v_2$, the unit circle is the set of $(x, y)$ with

$$w_1x^2 + w_2y^2 = 1.$$

Comparing coefficients gives $w_1 = \frac{1}{9}$ and $w_2 = 1$. Hence

$$\langle \mathbf{u}, \mathbf{v} \rangle = \frac{1}{9}u_1v_1 + u_2v_2.$$
