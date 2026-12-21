---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 42
question_label: "8"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q42.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
rubric_files: []
has_diagram: false
---

## Problem

Express the following as linear combinations of $\mathbf{u} = (2, 1, 4)$, $\mathbf{v} = (1, -1, 3)$, and $\mathbf{w} = (3, 2, 5)$.

(a) $(-9, -7, -15)$

(b) $(6, 11, 6)$

(c) $(0, 0, 0)$

## Hint

Write $a\mathbf{u} + b\mathbf{v} + c\mathbf{w}$ and solve the resulting $3 \times 3$ system.

## Solution

Write $a\mathbf{u} + b\mathbf{v} + c\mathbf{w} = (2a + b + 3c,\ a - b + 2c,\ 4a + 3b + 5c)$.

(a) Solving
$$\begin{aligned} 2a + b + 3c &= -9 \\ a - b + 2c &= -7 \\ 4a + 3b + 5c &= -15 \end{aligned}$$
gives $a = -2$, $b = 1$, $c = -2$, so $(-9, -7, -15) = -2\mathbf{u} + \mathbf{v} - 2\mathbf{w}$.

(b) The same procedure gives $a = 4$, $b = -5$, $c = 1$, so $(6, 11, 6) = 4\mathbf{u} - 5\mathbf{v} + \mathbf{w}$.

(c) $(0, 0, 0) = 0\mathbf{u} + 0\mathbf{v} + 0\mathbf{w}$.
