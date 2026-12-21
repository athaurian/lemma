---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q198"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q198.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, let $R^{2}$ have the Euclidean inner product and use the Gram-Schmidt process to transform the basis $\{\mathbf{u}_{1}, \mathbf{u}_{2}\}$ into an orthonormal basis. Draw both sets of basis vectors in the $xy$-plane.

**28.** $\mathbf{u}_{1} = (1, 0)$, $\mathbf{u}_{2} = (3, -5)$

## Hint

Set $\mathbf{v}_{1} = \mathbf{u}_{1}$ and $\mathbf{v}_{2} = \mathbf{u}_{2} - \frac{\mathbf{u}_{2} \cdot \mathbf{v}_{1}}{\mathbf{v}_{1} \cdot \mathbf{v}_{1}}\mathbf{v}_{1}$, then normalize both vectors.

## Solution

Step 1. $\mathbf{v}_{1} = \mathbf{u}_{1} = (1, 0)$, with $\|\mathbf{v}_{1}\|^{2} = 1$.

Step 2. Since $\mathbf{u}_{2} \cdot \mathbf{v}_{1} = 3$,
$$\mathbf{v}_{2} = \mathbf{u}_{2} - 3\mathbf{v}_{1} = (3, -5) - (3, 0) = (0, -5),$$
with $\|\mathbf{v}_{2}\|^{2} = 25$.

Normalizing gives the orthonormal basis
$$\mathbf{q}_{1} = (1, 0), \qquad \mathbf{q}_{2} = (0, -1).$$
Indeed $\mathbf{q}_{1} \cdot \mathbf{q}_{2} = 0$ and both have norm $1$.

Drawing: $\mathbf{u}_{1}$ points along the positive $x$-axis and $\mathbf{u}_{2}$ points right and down. The vector $\mathbf{q}_{1}$ is the unit vector along $\mathbf{u}_{1}$, and $\mathbf{q}_{2}$ points straight down along the negative $y$-axis.
