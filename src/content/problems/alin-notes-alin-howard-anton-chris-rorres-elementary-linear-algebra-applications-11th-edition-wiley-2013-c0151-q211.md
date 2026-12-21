---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q211"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 196 / book p. 182)"
rubric_files: []
has_diagram: false
---

## Problem

22. Suppose that $V = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ and $W = \{\mathbf{w}_1, \mathbf{w}_2\}$ are two sets of vectors such that each vector in $V$ is orthogonal to each vector in $W$. Prove that if $a_1$, $a_2$, $a_3$, $b_1$, $b_2$ are any scalars, then the vectors $\mathbf{v} = a_1\mathbf{v}_1 + a_2\mathbf{v}_2 + a_3\mathbf{v}_3$ and $\mathbf{w} = b_1\mathbf{w}_1 + b_2\mathbf{w}_2$ are orthogonal.

## Hint

Expand $\mathbf{v}\cdot\mathbf{w}$ into nine terms of the form $a_ib_j(\mathbf{v}_i\cdot\mathbf{w}_j)$, all of which vanish.

## Solution

By bilinearity of the dot product,

$$\mathbf{v}\cdot\mathbf{w} = \sum_{i=1}^{3}\sum_{j=1}^{2} a_i b_j (\mathbf{v}_i\cdot\mathbf{w}_j).$$

Every $\mathbf{v}_i\cdot\mathbf{w}_j = 0$ by hypothesis, so the whole sum is $0$: $\mathbf{v}$ and $\mathbf{w}$ are orthogonal.
