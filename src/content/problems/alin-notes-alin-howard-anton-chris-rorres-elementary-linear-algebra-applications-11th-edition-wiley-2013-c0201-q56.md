---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 56
question_label: "22"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q56.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{v}_1 = (1, 6, 4)$, $\mathbf{v}_2 = (2, 4, -1)$, $\mathbf{v}_3 = (-1, 2, 5)$, and $\mathbf{w}_1 = (1, -2, -5)$, $\mathbf{w}_2 = (0, 8, 9)$. Use Theorem 4.2.6 to show that $\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\} = \operatorname{span}\{\mathbf{w}_1, \mathbf{w}_2\}$.

## Hint

Show each $\mathbf{v}_i$ is a combination of $\mathbf{w}_1, \mathbf{w}_2$ and each $\mathbf{w}_j$ is a combination of $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$.

## Solution

The two spanning sets have the same span because each group of vectors lies in the span of the other:

$$\mathbf{w}_1 = -\mathbf{v}_1 + \mathbf{v}_2, \qquad \mathbf{w}_2 = \mathbf{v}_1 + \mathbf{v}_2,$$
and conversely
$$\mathbf{v}_1 = -\tfrac{1}{2}\mathbf{w}_1 + \tfrac{1}{2}\mathbf{w}_2, \qquad \mathbf{v}_2 = \tfrac{1}{2}\mathbf{w}_1 + \tfrac{1}{2}\mathbf{w}_2, \qquad \mathbf{v}_3 = \tfrac{13}{2}\mathbf{w}_1 + \tfrac{5}{2}\mathbf{w}_2.$$
By Theorem 4.2.6 the two spans are equal.
