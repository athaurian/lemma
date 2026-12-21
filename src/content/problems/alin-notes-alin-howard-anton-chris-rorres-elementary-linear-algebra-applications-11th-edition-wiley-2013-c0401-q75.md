---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q75"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q75.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

18. A rectangular $x'y'z'$-coordinate system is obtained by rotating an $xyz$-coordinate system counterclockwise about the $y$-axis through an angle $\theta$ (looking along the positive $y$-axis toward the origin). Find a matrix $A$ such that
$$\begin{bmatrix} x' \\ y' \\ z' \end{bmatrix} = A\begin{bmatrix} x \\ y \\ z \end{bmatrix}$$
where $(x, y, z)$ and $(x', y', z')$ are the coordinates of the same point in the $xyz$- and $x'y'z'$-systems, respectively.

## Hint

The coordinate change is the transpose of the usual rotation of points about the $y$-axis.

## Solution

Rotating the axes counterclockwise by $\theta$ is the same as rotating the point clockwise by $\theta$, so $A$ is the transpose of the point-rotation matrix
$$R_y(\theta) = \begin{bmatrix} \cos\theta & 0 & \sin\theta \\ 0 & 1 & 0 \\ -\sin\theta & 0 & \cos\theta \end{bmatrix}.$$
Thus
$$A = \begin{bmatrix} \cos\theta & 0 & -\sin\theta \\ 0 & 1 & 0 \\ \sin\theta & 0 & \cos\theta \end{bmatrix}.$$
