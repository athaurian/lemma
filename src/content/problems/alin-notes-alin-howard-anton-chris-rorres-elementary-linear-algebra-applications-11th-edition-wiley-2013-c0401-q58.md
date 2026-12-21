---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q58.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

1. In each part of Exercises 1-4, determine whether the matrix is orthogonal, and if so find its inverse.
(a) $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$
(b) $\begin{bmatrix} \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix}$

## Hint

A square matrix is orthogonal when its columns are orthonormal, equivalently when $A^TA = I$. Then $A^{-1} = A^T$.

## Solution

(a) $A^TA = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$, so $A$ is orthogonal and $A^{-1} = A^T = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$.

(b) The columns are $(1/\sqrt{2}, 1/\sqrt{2})$ and $(-1/\sqrt{2}, 1/\sqrt{2})$. Both are unit vectors and their dot product is $-1/2 + 1/2 = 0$, so $A$ is orthogonal. Then
$$A^{-1} = A^T = \begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\ -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix}.$$
