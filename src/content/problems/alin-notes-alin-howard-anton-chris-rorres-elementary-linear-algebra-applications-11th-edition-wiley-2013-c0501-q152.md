---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es101"
question_number: 12
question_label: "12"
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

What does Equation (11) become if the three distinct points are collinear?

## Hint

Are the rows $(\mathbf{p}_i, 1)$ of three collinear points linearly independent?

## Solution

Equation (11) is
\[\begin{vmatrix} x & y & z & 1 \\ x_1 & y_1 & z_1 & 1 \\ x_2 & y_2 & z_2 & 1 \\ x_3 & y_3 & z_3 & 1 \end{vmatrix} = 0.\]
If the three points are collinear, their homogeneous coordinate vectors $(\mathbf{p}_i, 1)$ are linearly dependent: there are scalars $\alpha_i$, not all zero, with $\alpha_1 + \alpha_2 + \alpha_3 = 0$ and $\alpha_1\mathbf{p}_1 + \alpha_2\mathbf{p}_2 + \alpha_3\mathbf{p}_3 = \mathbf{0}$. Hence three rows of the determinant are dependent for every $(x,y,z)$, and the determinant vanishes identically.

So the equation degenerates to $0 = 0$: a plane is no longer determined, which is consistent with the fact that infinitely many planes pass through a line.
