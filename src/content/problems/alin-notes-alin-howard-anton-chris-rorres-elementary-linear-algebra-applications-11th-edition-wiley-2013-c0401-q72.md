---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q72.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

15. Let a rectangular $x'y'z'$-coordinate system be obtained by rotating a rectangular $xyz$-coordinate system counterclockwise about the $z$-axis (looking down the $z$-axis) through the angle $\theta = \pi/4$.
(a) Find the $x'y'z'$-coordinates of the point whose $xyz$-coordinates are $(-1, 2, 5)$.
(b) Find the $xyz$-coordinates of the point whose $x'y'z'$-coordinates are $(1, 6, -3)$.

## Hint

From Example 6, $\begin{bmatrix} x' \\ y' \\ z' \end{bmatrix} = \begin{bmatrix} \cos\theta & \sin\theta & 0 \\ -\sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix}$.

## Solution

With $\theta = \pi/4$, $\cos\theta = \sin\theta = \sqrt{2}/2$, so
$$A_z = \begin{bmatrix} \frac{\sqrt{2}}{2} & \frac{\sqrt{2}}{2} & 0 \\ -\frac{\sqrt{2}}{2} & \frac{\sqrt{2}}{2} & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
(a) $A_z\begin{bmatrix} -1 \\ 2 \\ 5 \end{bmatrix} = \begin{bmatrix} \frac{\sqrt{2}}{2} \\ \frac{3\sqrt{2}}{2} \\ 5 \end{bmatrix}$.
(b) $A_z^{-1} = A_z^T$, so $\begin{bmatrix} x \\ y \\ z \end{bmatrix} = A_z^T\begin{bmatrix} 1 \\ 6 \\ -3 \end{bmatrix} = \begin{bmatrix} -\frac{5\sqrt{2}}{2} \\ \frac{7\sqrt{2}}{2} \\ -3 \end{bmatrix}$.
