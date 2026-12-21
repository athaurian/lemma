---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q105"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 177 / book p. 163)"
rubric_files: []
has_diagram: false
---

## Problem

33. Show that if $\mathbf{v}$ is orthogonal to both $\mathbf{w}_1$ and $\mathbf{w}_2$, then $\mathbf{v}$ is orthogonal to $k_1\mathbf{w}_1 + k_2\mathbf{w}_2$ for all scalars $k_1$ and $k_2$.

## Hint

Expand $\mathbf{v}\cdot(k_1\mathbf{w}_1 + k_2\mathbf{w}_2)$ using bilinearity.

## Solution

By the distributive and homogeneity properties of the dot product,

$$\mathbf{v}\cdot(k_1\mathbf{w}_1 + k_2\mathbf{w}_2) = k_1(\mathbf{v}\cdot\mathbf{w}_1) + k_2(\mathbf{v}\cdot\mathbf{w}_2) = k_1\cdot 0 + k_2\cdot 0 = 0,$$

so $\mathbf{v}$ is orthogonal to the linear combination.
