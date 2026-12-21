---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q74"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q74.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

17. Repeat Exercise 15 for a rotation of $\theta = \pi/3$ counterclockwise about the $y$-axis (looking along the positive $y$-axis toward the origin).

## Hint

For a rotation about the $y$-axis the coordinate matrix is $\begin{bmatrix} \cos\theta & 0 & -\sin\theta \\ 0 & 1 & 0 \\ \sin\theta & 0 & \cos\theta \end{bmatrix}$.

## Solution

With $\theta = \pi/3$, $\cos\theta = 1/2$ and $\sin\theta = \sqrt{3}/2$, so
$$A_y = \begin{bmatrix} \frac{1}{2} & 0 & -\frac{\sqrt{3}}{2} \\ 0 & 1 & 0 \\ \frac{\sqrt{3}}{2} & 0 & \frac{1}{2} \end{bmatrix}.$$
(a) $A_y\begin{bmatrix} -1 \\ 2 \\ 5 \end{bmatrix} = \begin{bmatrix} -\frac{1}{2} - \frac{5\sqrt{3}}{2} \\ 2 \\ -\frac{\sqrt{3}}{2} + \frac{5}{2} \end{bmatrix}$.
(b) Using $A_y^{-1} = A_y^T$, $\begin{bmatrix} x \\ y \\ z \end{bmatrix} = A_y^T\begin{bmatrix} 1 \\ 6 \\ -3 \end{bmatrix} = \begin{bmatrix} \frac{1}{2} - \frac{3\sqrt{3}}{2} \\ 6 \\ -\frac{\sqrt{3}}{2} - \frac{3}{2} \end{bmatrix}$.
