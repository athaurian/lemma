---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q166"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 166
question_label: "14"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 228)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ be a basis for a vector space $V$. Show that $\{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$ is also a basis, where $\mathbf{u}_1 = \mathbf{v}_1$, $\mathbf{u}_2 = \mathbf{v}_1 + \mathbf{v}_2$, and $\mathbf{u}_3 = \mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3$.

## Hint

Express $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ in terms of $\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3$, then check independence.

## Solution

First, each $\mathbf{u}_i$ is a combination of the $\mathbf{v}_j$, and conversely
$$\mathbf{v}_1 = \mathbf{u}_1, \quad \mathbf{v}_2 = \mathbf{u}_2 - \mathbf{u}_1, \quad \mathbf{v}_3 = \mathbf{u}_3 - \mathbf{u}_2,$$
so the two sets span the same space $V$.

For independence, suppose $c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + c_3\mathbf{u}_3 = \mathbf{0}$. Substituting,
$$(c_1 + c_2 + c_3)\mathbf{v}_1 + (c_2 + c_3)\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}.$$
Since the $\mathbf{v}_i$ are independent, $c_3 = 0$, then $c_2 = 0$, then $c_1 = 0$. Hence the $\mathbf{u}_i$ are linearly independent and span $V$, so they form a basis.
