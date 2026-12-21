---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q164"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 164
question_label: "12"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q164.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 228)"
rubric_files: []
has_diagram: false
---

## Problem

Find a standard basis vector for $\mathbb{R}^3$ that can be added to the set $\{\mathbf{v}_1, \mathbf{v}_2\}$ to produce a basis for $\mathbb{R}^3$.

(a) $\mathbf{v}_1 = (-1, 2, 3)$, $\mathbf{v}_2 = (1, -2, -2)$

(b) $\mathbf{v}_1 = (1, -1, 0)$, $\mathbf{v}_2 = (3, 1, -2)$

## Hint

Try the standard unit vectors and check the determinant of the resulting $3 \times 3$ matrix.

## Solution

(a) With $\mathbf{e}_1 = (1, 0, 0)$,
$$\begin{vmatrix} -1 & 2 & 3 \\ 1 & -2 & -2 \\ 1 & 0 & 0 \end{vmatrix} = 2 \neq 0,$$
so $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{e}_1\}$ is a basis. (Other choices also work.)

(b) With $\mathbf{e}_1 = (1, 0, 0)$,
$$\begin{vmatrix} 1 & -1 & 0 \\ 3 & 1 & -2 \\ 1 & 0 & 0 \end{vmatrix} = 2 \neq 0,$$
so $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{e}_1\}$ is a basis.
