---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q104"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 104
question_label: "4.9 Exercise 38"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q104.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 283 / book p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If multiplication by $A$ rotates a vector $\mathbf{x}$ in the $xy$-plane through an angle $\theta$, what is the effect of multiplying $\mathbf{x}$ by $A^T$? Explain your reasoning.

## Hint

For a rotation matrix $A = R_\theta$ we have $A^T = A^{-1}$ because rotation matrices are orthogonal.

## Solution

Here $A = R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$, so

$$A^T = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix} = \begin{bmatrix} \cos(-\theta) & -\sin(-\theta) \\ \sin(-\theta) & \cos(-\theta) \end{bmatrix} = R_{-\theta}.$$

So multiplication by $A^T$ rotates $\mathbf{x}$ through the angle $-\theta$, that is, the same amount in the opposite (clockwise) direction. The reasoning is that a rotation matrix is orthogonal, so its transpose is its inverse, and the inverse of a rotation by $\theta$ is a rotation by $-\theta$.
