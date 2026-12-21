---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q73.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

16. Repeat Exercise 15 for a rotation of $\theta = 3\pi/4$ counterclockwise about the $x$-axis (looking along the positive $x$-axis toward the origin).

## Hint

For a rotation about the $x$-axis the coordinate matrix is $\begin{bmatrix} 1 & 0 & 0 \\ 0 & \cos\theta & \sin\theta \\ 0 & -\sin\theta & \cos\theta \end{bmatrix}$.

## Solution

With $\theta = 3\pi/4$, $\cos\theta = -\sqrt{2}/2$ and $\sin\theta = \sqrt{2}/2$, so
$$A_x = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -\frac{\sqrt{2}}{2} & \frac{\sqrt{2}}{2} \\ 0 & -\frac{\sqrt{2}}{2} & -\frac{\sqrt{2}}{2} \end{bmatrix}.$$
(a) $A_x\begin{bmatrix} -1 \\ 2 \\ 5 \end{bmatrix} = \begin{bmatrix} -1 \\ \frac{3\sqrt{2}}{2} \\ -\frac{7\sqrt{2}}{2} \end{bmatrix}$.
(b) Using $A_x^{-1} = A_x^T$, $\begin{bmatrix} x \\ y \\ z \end{bmatrix} = A_x^T\begin{bmatrix} 1 \\ 6 \\ -3 \end{bmatrix} = \begin{bmatrix} 1 \\ -\frac{3\sqrt{2}}{2} \\ \frac{9\sqrt{2}}{2} \end{bmatrix}$.
