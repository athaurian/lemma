---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q174"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 174
question_label: "22"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 229)"
rubric_files: []
has_diagram: false
---

## Problem

Let $S$ be a basis for an $n$-dimensional vector space $V$. Prove that if $\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_r$ form a linearly independent set of vectors in $V$, then the coordinate vectors $(\mathbf{v}_1)_S, (\mathbf{v}_2)_S, \ldots, (\mathbf{v}_r)_S$ form a linearly independent set in $\mathbb{R}^n$, and conversely.

## Hint

Use that the coordinate map is a one-to-one linear correspondence: $\big(c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r\big)_S = c_1(\mathbf{v}_1)_S + \cdots + c_r(\mathbf{v}_r)_S$, and it equals $\mathbf{0}$ only for the zero vector.

## Solution

The coordinate map $\mathbf{v} \mapsto (\mathbf{v})_S$ is linear and one-to-one: $(c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r)_S = c_1(\mathbf{v}_1)_S + \cdots + c_r(\mathbf{v}_r)_S$, and $(\mathbf{v})_S = (0, \ldots, 0)$ exactly when $\mathbf{v} = \mathbf{0}$ (Theorem 4.4.1).

If the $\mathbf{v}_i$ are linearly independent and $c_1(\mathbf{v}_1)_S + \cdots + c_r(\mathbf{v}_r)_S = \mathbf{0}$, then $(c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r)_S = \mathbf{0}$, so $c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r = \mathbf{0}$, and hence $c_1 = \cdots = c_r = 0$.

Conversely, if the coordinate vectors are independent and $c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r = \mathbf{0}$, applying the coordinate map gives $c_1(\mathbf{v}_1)_S + \cdots + c_r(\mathbf{v}_r)_S = \mathbf{0}$, so all $c_i = 0$.
