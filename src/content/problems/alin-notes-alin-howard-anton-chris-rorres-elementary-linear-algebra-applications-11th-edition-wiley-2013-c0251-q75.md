---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q75"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 75
question_label: "4.9 Exercise 9"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q75.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 282 / book p. 268)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use matrix multiplication to find the image of the vector $(3, -4)$ when it is rotated about the origin through an angle of

(a) $\theta = 30^{\circ}$. (b) $\theta = -60^{\circ}$. (c) $\theta = 45^{\circ}$. (d) $\theta = 90^{\circ}$.

## Hint

Use $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ and the exact values of sine and cosine at each angle.

## Solution

**(a)** $\theta = 30^{\circ}$: $\begin{bmatrix} \tfrac{\sqrt{3}}{2} & -\tfrac{1}{2} \\ \tfrac{1}{2} & \tfrac{\sqrt{3}}{2} \end{bmatrix}\begin{bmatrix} 3 \\ -4 \end{bmatrix} = \begin{bmatrix} \tfrac{3\sqrt{3}}{2} + 2 \\ \tfrac{3}{2} - 2\sqrt{3} \end{bmatrix}$

**(b)** $\theta = -60^{\circ}$: $\begin{bmatrix} \tfrac{1}{2} & \tfrac{\sqrt{3}}{2} \\ -\tfrac{\sqrt{3}}{2} & \tfrac{1}{2} \end{bmatrix}\begin{bmatrix} 3 \\ -4 \end{bmatrix} = \begin{bmatrix} \tfrac{3}{2} - 2\sqrt{3} \\ -\tfrac{3\sqrt{3}}{2} - 2 \end{bmatrix}$

**(c)** $\theta = 45^{\circ}$: $\begin{bmatrix} \tfrac{\sqrt{2}}{2} & -\tfrac{\sqrt{2}}{2} \\ \tfrac{\sqrt{2}}{2} & \tfrac{\sqrt{2}}{2} \end{bmatrix}\begin{bmatrix} 3 \\ -4 \end{bmatrix} = \begin{bmatrix} \tfrac{7\sqrt{2}}{2} \\ -\tfrac{\sqrt{2}}{2} \end{bmatrix}$

**(d)** $\theta = 90^{\circ}$: $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 3 \\ -4 \end{bmatrix} = \begin{bmatrix} 4 \\ 3 \end{bmatrix}$
