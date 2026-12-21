---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q43.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 414 / book p. 400)"
rubric_files: []
has_diagram: false
---

## Problem

7. Let $R^3$ have the Euclidean inner product. Find two vectors of length 1 that are orthogonal to all three of the vectors $\mathbf{u}_1 = (1, -1, 1)$, $\mathbf{u}_2 = (-2, 1, -2)$, and $\mathbf{u}_3 = (-1, 0, -1)$.

## Hint

The orthogonal complement of the span of the three vectors is one-dimensional. Compute a cross product such as $\mathbf{u}_1 \times \mathbf{u}_2$ and normalize.

## Solution

$$\mathbf{u}_1 \times \mathbf{u}_2 = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ 1 & -1 & 1 \\ -2 & 1 & -2 \end{vmatrix} = (1, 0, -1).$$
This vector is also orthogonal to $\mathbf{u}_3$: $(1,0,-1)\cdot(-1,0,-1) = -1 + 0 + 1 = 0$. Since $\mathbf{u}_1$ and $\mathbf{u}_2$ are not parallel, the orthogonal complement is the line $\operatorname{span}\{(1,0,-1)\}$. The two unit vectors are
$$\pm\frac{1}{\sqrt{2}}(1, 0, -1).$$
