---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q85"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 85
question_label: "6"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$, $B$, $C$, and $D$ be four distinct noncollinear points in 3-space. If $\overrightarrow{AB} \times \overrightarrow{CD} \neq \mathbf{0}$ and $\overrightarrow{AC} \cdot (\overrightarrow{AB} \times \overrightarrow{CD}) = 0$, explain why the line through $A$ and $B$ must intersect the line through $C$ and $D$.

## Hint

The first condition says the two lines are not parallel. The second says the vector joining $A$ to $C$ is coplanar with the two direction vectors.

## Solution

Let $\mathbf{p} = \overrightarrow{AB}$ and $\mathbf{q} = \overrightarrow{CD}$. The condition $\mathbf{p} \times \mathbf{q} \neq \mathbf{0}$ says $\mathbf{p}$ and $\mathbf{q}$ are not parallel, so the two lines have different directions. The condition $\overrightarrow{AC} \cdot (\mathbf{p} \times \mathbf{q}) = 0$ says $\overrightarrow{AC}$ lies in the plane spanned by $\mathbf{p}$ and $\mathbf{q}$ (the triple product vanishes exactly when the three vectors are coplanar). Hence all four points lie in the plane through $A$ with directions $\mathbf{p}$ and $\mathbf{q}$: the line $AB$ lies in that plane, and so does the line $CD$. Two nonparallel lines in one plane must intersect. Therefore the line through $A$ and $B$ intersects the line through $C$ and $D$.
