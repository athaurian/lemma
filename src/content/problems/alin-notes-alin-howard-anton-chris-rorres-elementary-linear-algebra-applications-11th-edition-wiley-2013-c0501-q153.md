---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q153"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es101"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "determinants"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 546 / book p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

What does Equation (12) become if the four points are coplanar?

## Hint

Four coplanar points are affinely dependent, so their homogeneous coordinate vectors are linearly dependent.

## Solution

Equation (12) is
\[\begin{vmatrix} x^2+y^2+z^2 & x & y & z & 1 \\ x_1^2+y_1^2+z_1^2 & x_1 & y_1 & z_1 & 1 \\ \vdots & & & & \vdots \\ x_4^2+y_4^2+z_4^2 & x_4 & y_4 & z_4 & 1 \end{vmatrix} = 0.\]
If the four points are coplanar, they are affinely dependent: there are scalars $\alpha_i$, not all zero, with $\alpha_1 + \alpha_2 + \alpha_3 + \alpha_4 = 0$ and $\alpha_1\mathbf{p}_1 + \dots + \alpha_4\mathbf{p}_4 = \mathbf{0}$. Hence the four point rows are linearly dependent and the determinant vanishes identically, so the equation degenerates to $0 = 0$.

So no sphere is determined: infinitely many spheres pass through four coplanar points (for instance, every sphere through their circumcircle in that plane).
