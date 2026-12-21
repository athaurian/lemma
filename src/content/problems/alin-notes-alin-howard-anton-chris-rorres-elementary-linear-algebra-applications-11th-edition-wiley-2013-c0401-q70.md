---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q70.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

13. Let a rectangular $x'y'$-coordinate system be obtained by rotating a rectangular $xy$-coordinate system counterclockwise through the angle $\theta = \pi/3$.
(a) Find the $x'y'$-coordinates of the point whose $xy$-coordinates are $(-2, 6)$.
(b) Find the $xy$-coordinates of the point whose $x'y'$-coordinates are $(5, 2)$.

## Hint

The rotation equations are $\begin{bmatrix} x' \\ y' \end{bmatrix} = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}$, and the inverse uses the transpose.

## Solution

With $\theta = \pi/3$, $\cos\theta = 1/2$ and $\sin\theta = \sqrt{3}/2$, so the rotation matrix is
$$R = \begin{bmatrix} \frac{1}{2} & \frac{\sqrt{3}}{2} \\ -\frac{\sqrt{3}}{2} & \frac{1}{2} \end{bmatrix}.$$
(a) $\begin{bmatrix} x' \\ y' \end{bmatrix} = R\begin{bmatrix} -2 \\ 6 \end{bmatrix} = \begin{bmatrix} -1 + 3\sqrt{3} \\ \sqrt{3} + 3 \end{bmatrix}$.
(b) $\begin{bmatrix} x \\ y \end{bmatrix} = R^T\begin{bmatrix} 5 \\ 2 \end{bmatrix} = \begin{bmatrix} \frac{5}{2} - \sqrt{3} \\ 1 + \frac{5\sqrt{3}}{2} \end{bmatrix}$.
