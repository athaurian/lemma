---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q76"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 76
question_label: "4.9 Exercise 10"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q76.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 282 / book p. 268)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use matrix multiplication to find the image of the nonzero vector $\mathbf{v} = (v_1, v_2)$ when it is rotated about the origin through

(a) a positive angle $\alpha$. (b) a negative angle $-\alpha$.

## Hint

For (b) use $R_{-\alpha}$, which equals $R_\alpha^T$ because $\cos(-\alpha) = \cos\alpha$ and $\sin(-\alpha) = -\sin\alpha$.

## Solution

**(a)** $\begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} v_1\cos\alpha - v_2\sin\alpha \\ v_1\sin\alpha + v_2\cos\alpha \end{bmatrix}$

**(b)** $\begin{bmatrix} \cos\alpha & \sin\alpha \\ -\sin\alpha & \cos\alpha \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} v_1\cos\alpha + v_2\sin\alpha \\ -v_1\sin\alpha + v_2\cos\alpha \end{bmatrix}$
