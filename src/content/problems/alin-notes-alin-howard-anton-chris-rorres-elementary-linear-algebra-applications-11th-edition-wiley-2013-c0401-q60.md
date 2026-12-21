---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q60.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

3. In each part of Exercises 1-4, determine whether the matrix is orthogonal, and if so find its inverse.
(a) $\begin{bmatrix} 0 & 1 & \frac{1}{\sqrt{2}} \\ 1 & 0 & 0 \\ 0 & 0 & \frac{1}{\sqrt{2}} \end{bmatrix}$
(b) $\begin{bmatrix} -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} & \frac{1}{\sqrt{3}} \\ 0 & -\frac{2}{\sqrt{6}} & \frac{1}{\sqrt{3}} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} & \frac{1}{\sqrt{3}} \end{bmatrix}$

## Hint

Columns must be pairwise orthogonal unit vectors.

## Solution

(a) Not orthogonal. The second and third columns $(1,0,0)$ and $(1/\sqrt{2},0,1/\sqrt{2})$ have dot product $1/\sqrt{2} \neq 0$ (and the third column is not a unit vector).

(b) The columns are
$$\mathbf{c}_1 = \frac{1}{\sqrt{2}}(-1,0,1), \quad \mathbf{c}_2 = \frac{1}{\sqrt{6}}(1,-2,1), \quad \mathbf{c}_3 = \frac{1}{\sqrt{3}}(1,1,1).$$
Each has norm 1, and $\mathbf{c}_1\cdot\mathbf{c}_2 = (-1-0+1)/\sqrt{12} = 0$, $\mathbf{c}_1\cdot\mathbf{c}_3 = (-1+0+1)/\sqrt{6} = 0$, $\mathbf{c}_2\cdot\mathbf{c}_3 = (1-2+1)/\sqrt{18} = 0$. So $A$ is orthogonal and
$$A^{-1} = A^T = \begin{bmatrix} -\frac{1}{\sqrt{2}} & 0 & \frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{6}} & -\frac{2}{\sqrt{6}} & \frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{3}} \end{bmatrix}.$$
