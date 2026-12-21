---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q175"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 175
question_label: "23"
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

Let $S = \{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_r\}$ be a nonempty set of vectors in an $n$-dimensional vector space $V$. Prove that if the vectors in $S$ span $V$, then the coordinate vectors $(\mathbf{v}_1)_S, (\mathbf{v}_2)_S, \ldots, (\mathbf{v}_r)_S$ span $\mathbb{R}^n$, and conversely.

## Hint

Every $\mathbf{b} \in \mathbb{R}^n$ is $(\mathbf{v})_S$ for some $\mathbf{v} \in V$, and $\mathbf{v}$ is a combination of the $\mathbf{v}_i$.

## Solution

Suppose $S$ spans $V$. Any $\mathbf{b} \in \mathbb{R}^n$ has the form $(\mathbf{v})_S$ for some $\mathbf{v} \in V$. Write $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r$. Then
$$\mathbf{b} = (\mathbf{v})_S = c_1(\mathbf{v}_1)_S + \cdots + c_r(\mathbf{v}_r)_S,$$
so the coordinate vectors span $\mathbb{R}^n$.

Conversely, suppose the coordinate vectors span $\mathbb{R}^n$, and let $\mathbf{v} \in V$. Then $(\mathbf{v})_S = c_1(\mathbf{v}_1)_S + \cdots + c_r(\mathbf{v}_r)_S$ for some scalars, so
$$(\mathbf{v})_S = (c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r)_S.$$
The coordinate map is one-to-one, hence $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r$, and $S$ spans $V$.
