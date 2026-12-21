---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q99"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 99
question_label: "4.9 Exercise 33"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q99.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 283 / book p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Formula (3) to find the standard matrix for a rotation of $180^{\circ}$ about the axis determined by the vector $\mathbf{v} = (2, 2, 1)$. [Note: Formula (3) requires that the vector defining the axis of rotation have length 1.]

## Hint

For $\theta = 180^{\circ}$, Formula (3) reduces to $R = 2\mathbf{u}\mathbf{u}^T - I$, where $\mathbf{u} = \mathbf{v}/\|\mathbf{v}\|$.

## Solution

Normalize: $\|\mathbf{v}\| = \sqrt{4 + 4 + 1} = 3$, so $\mathbf{u} = \left(\tfrac{2}{3}, \tfrac{2}{3}, \tfrac{1}{3}\right)$.

With $\sin 180^{\circ} = 0$ and $\cos 180^{\circ} = -1$,

$$R = I + 0 \cdot K + (1 - (-1))K^2 = I + 2K^2 = 2\mathbf{u}\mathbf{u}^T - I,$$

using $K^2 = \mathbf{u}\mathbf{u}^T - I$. Now

$$\mathbf{u}\mathbf{u}^T = \frac{1}{9}\begin{bmatrix} 4 & 4 & 2 \\ 4 & 4 & 2 \\ 2 & 2 & 1 \end{bmatrix},$$

so

$$R = \frac{2}{9}\begin{bmatrix} 4 & 4 & 2 \\ 4 & 4 & 2 \\ 2 & 2 & 1 \end{bmatrix} - \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} = \frac{1}{9}\begin{bmatrix} -1 & 8 & 4 \\ 8 & -1 & 4 \\ 4 & 4 & -7 \end{bmatrix}.$$
