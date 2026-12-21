---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 100
question_label: "4.9 Exercise 34"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q100.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 283 / book p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Formula (3) to find the standard matrix for a rotation of $\pi/2$ radians about the axis determined by $\mathbf{v} = (1, 1, 1)$. [Note: Formula (3) requires that the vector defining the axis of rotation have length 1.]

## Hint

Normalize $\mathbf{v}$ to $\mathbf{u} = \tfrac{1}{\sqrt{3}}(1, 1, 1)$, then use Formula (3) with $\theta = \pi/2$, so $\sin\theta = 1$ and $\cos\theta = 0$.

## Solution

Since $\|\mathbf{v}\| = \sqrt{3}$, take $\mathbf{u} = \tfrac{1}{\sqrt{3}}(1, 1, 1)$. Formula (3) with $\theta = \pi/2$ gives $R = I + K + K^2$, where $K = \tfrac{1}{\sqrt{3}}\begin{bmatrix} 0 & -1 & 1 \\ 1 & 0 & -1 \\ -1 & 1 & 0 \end{bmatrix}$ and $K^2 = \mathbf{u}\mathbf{u}^T - I = \tfrac{1}{3}\begin{bmatrix} -2 & 1 & 1 \\ 1 & -2 & 1 \\ 1 & 1 & -2 \end{bmatrix}$. Hence

$$R = \begin{bmatrix} \tfrac{1}{3} & \tfrac{1}{3} - \tfrac{\sqrt{3}}{3} & \tfrac{1}{3} + \tfrac{\sqrt{3}}{3} \\ \tfrac{1}{3} + \tfrac{\sqrt{3}}{3} & \tfrac{1}{3} & \tfrac{1}{3} - \tfrac{\sqrt{3}}{3} \\ \tfrac{1}{3} - \tfrac{\sqrt{3}}{3} & \tfrac{1}{3} + \tfrac{\sqrt{3}}{3} & \tfrac{1}{3} \end{bmatrix}.$$
