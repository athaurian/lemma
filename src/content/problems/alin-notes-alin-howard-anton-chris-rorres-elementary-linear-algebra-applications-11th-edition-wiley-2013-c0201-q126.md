---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 126
question_label: "12"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q126.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 219)"
rubric_files: []
has_diagram: false
---

## Problem

Find the coordinate vector of $\mathbf{w}$ relative to the basis $S = \{\mathbf{u}_1, \mathbf{u}_2\}$ for $\mathbb{R}^2$.

(a) $\mathbf{u}_1 = (1, -1)$, $\mathbf{u}_2 = (1, 1)$; $\mathbf{w} = (1, 0)$

(b) $\mathbf{u}_1 = (1, -1)$, $\mathbf{u}_2 = (1, 1)$; $\mathbf{w} = (0, 1)$

## Hint

Solve $c_1\mathbf{u}_1 + c_2\mathbf{u}_2 = \mathbf{w}$.

## Solution

(a) $c_1(1, -1) + c_2(1, 1) = (1, 0)$ gives $c_1 + c_2 = 1$ and $-c_1 + c_2 = 0$. Hence $c_1 = c_2 = 1/2$ and $(\mathbf{w})_S = (1/2, 1/2)$.

(b) $c_1(1, -1) + c_2(1, 1) = (0, 1)$ gives $c_1 + c_2 = 0$ and $-c_1 + c_2 = 1$. Hence $c_2 = 1/2$, $c_1 = -1/2$, and $(\mathbf{w})_S = (-1/2, 1/2)$.
