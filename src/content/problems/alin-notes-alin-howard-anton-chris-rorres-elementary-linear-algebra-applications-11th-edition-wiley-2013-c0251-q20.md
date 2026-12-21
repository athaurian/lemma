---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 20
question_label: "4.7 Exercise 20"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Construct a matrix whose null space consists of all linear combinations of the vectors

$$\mathbf{v}_1 = \begin{bmatrix} 1 \\ -1 \\ 3 \\ 2 \end{bmatrix} \quad \text{and} \quad \mathbf{v}_2 = \begin{bmatrix} 2 \\ 0 \\ -2 \\ 4 \end{bmatrix}.$$

## Hint

The rows of the desired matrix must be orthogonal to both $\mathbf{v}_1$ and $\mathbf{v}_2$, so find a basis of the orthogonal complement of $\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2\}$ and use those vectors as rows.

## Solution

A vector $\mathbf{w} = (w_1, w_2, w_3, w_4)$ is orthogonal to $\mathbf{v}_1$ and $\mathbf{v}_2$ exactly when

$$\begin{aligned} w_1 - w_2 + 3w_3 + 2w_4 &= 0 \\ 2w_1 - 2w_3 + 4w_4 &= 0 \end{aligned}$$

Solving gives $w_1 = -4w_3 - w_4$ and $w_2 = -w_3 + w_4$ with $w_3, w_4$ free. Choosing $(w_3, w_4) = (1, 0)$ and $(0, 1)$ gives the rows $(1, 4, 1, 0)$ and $(-2, 0, 0, 1)$. Hence one possible matrix is

$$A = \begin{bmatrix} 1 & 4 & 1 & 0 \\ -2 & 0 & 0 & 1 \end{bmatrix}.$$

Its null space has dimension $4 - 2 = 2$ and contains $\mathbf{v}_1$ and $\mathbf{v}_2$, so it equals $\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2\}$.
