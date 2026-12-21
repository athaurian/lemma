---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q212"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 212
question_label: "20"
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

Let $B$ be a basis for $\mathbb{R}^n$. Prove that the vectors $\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k$ span $\mathbb{R}^n$ if and only if the vectors $[\mathbf{v}_1]_B, [\mathbf{v}_2]_B, \ldots, [\mathbf{v}_k]_B$ span $\mathbb{R}^n$.

## Hint

The coordinate map is an invertible linear map, so it preserves linear combinations and spans.

## Solution

The coordinate map $\mathbf{v} \mapsto [\mathbf{v}]_B$ is linear and one-to-one onto $\mathbb{R}^n$.

If the $\mathbf{v}_i$ span $\mathbb{R}^n$ and $\mathbf{b} \in \mathbb{R}^n$, write $\mathbf{b} = [\mathbf{v}]$ for some $\mathbf{v} = \sum c_i\mathbf{v}_i$. Then $[\mathbf{b}] = \sum c_i[\mathbf{v}_i]$, so the coordinate vectors span.

Conversely, if the coordinate vectors span and $\mathbf{v} \in \mathbb{R}^n$, then $[\mathbf{v}] = \sum c_i[\mathbf{v}_i] = [\sum c_i\mathbf{v}_i]$, hence $\mathbf{v} = \sum c_i\mathbf{v}_i$ because the coordinate map is one-to-one. So the $\mathbf{v}_i$ span.
