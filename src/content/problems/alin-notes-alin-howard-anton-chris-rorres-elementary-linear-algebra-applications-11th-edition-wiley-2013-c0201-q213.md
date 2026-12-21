---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q213"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 213
question_label: "21"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 236)"
rubric_files: []
has_diagram: false
---

## Problem

Let $B$ be a basis for $\mathbb{R}^n$. Prove that the vectors $\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k$ form a linearly independent set in $\mathbb{R}^n$ if and only if the vectors $[\mathbf{v}_1]_B, [\mathbf{v}_2]_B, \ldots, [\mathbf{v}_k]_B$ form a linearly independent set in $\mathbb{R}^n$.

## Hint

Apply the coordinate map to $\sum c_i\mathbf{v}_i = \mathbf{0}$.

## Solution

Suppose the $\mathbf{v}_i$ are linearly independent and $\sum c_i[\mathbf{v}_i]_B = \mathbf{0}$. Then
$$\Big[\sum c_i\mathbf{v}_i\Big]_B = \sum c_i[\mathbf{v}_i]_B = \mathbf{0} = [\mathbf{0}]_B,$$
so $\sum c_i\mathbf{v}_i = \mathbf{0}$ and hence all $c_i = 0$.

Conversely, if the coordinate vectors are linearly independent and $\sum c_i\mathbf{v}_i = \mathbf{0}$, applying the coordinate map gives $\sum c_i[\mathbf{v}_i]_B = \mathbf{0}$, so all $c_i = 0$.
