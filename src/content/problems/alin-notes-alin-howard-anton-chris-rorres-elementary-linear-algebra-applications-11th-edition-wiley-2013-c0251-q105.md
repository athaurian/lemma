---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q105"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 105
question_label: "4.9 Exercise 39"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 283 / book p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $\mathbf{x}_0$ be a nonzero column vector in $\mathbb{R}^2$, and suppose that $T: \mathbb{R}^2 \to \mathbb{R}^2$ is the transformation defined by the formula $T(\mathbf{x}) = \mathbf{x}_0 + R_\theta\mathbf{x}$, where $R_\theta$ is the standard matrix of the rotation of $\mathbb{R}^2$ about the origin through the angle $\theta$. Give a geometric description of this transformation. Is it a matrix transformation? Explain.

## Hint

Compare $T$ with the rotation about a point $\mathbf{c}$ other than the origin, which has the form $\mathbf{x} \mapsto \mathbf{c} + R(\mathbf{x} - \mathbf{c})$. Also test $T(\mathbf{0})$.

## Solution

Geometrically, $T$ rotates the plane through the angle $\theta$ about the origin and then translates the result by $\mathbf{x}_0$. Equivalently, when $\theta$ is not a multiple of $2\pi$ and $\mathbf{x}_0 \neq \mathbf{0}$, it is a rotation through $\theta$ about the point

$$\mathbf{c} = (I - R_\theta)^{-1}\mathbf{x}_0,$$

because $\mathbf{c} + R_\theta(\mathbf{x} - \mathbf{c}) = R_\theta\mathbf{x} + (I - R_\theta)\mathbf{c} = R_\theta\mathbf{x} + \mathbf{x}_0$.

It is not a matrix transformation (that is, not a linear transformation): a matrix transformation satisfies $T(\mathbf{0}) = \mathbf{0}$, but here $T(\mathbf{0}) = \mathbf{x}_0 \neq \mathbf{0}$. It is a rotation followed by a translation, which is an affine transformation, not a linear one.
