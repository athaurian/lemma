---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q235"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q235.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, find the least squares solution of the equation $A\mathbf{x}=\mathbf{b}$.

$$A=\begin{bmatrix} 1 & 0 & -1 \\ 2 & 1 & -2 \\ 1 & 1 & 0 \\ 1 & 1 & -1 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} 6 \\ 0 \\ 9 \\ 3 \end{bmatrix}$$

## Hint

Solve the normal equation $A^{T}A\mathbf{x}=A^{T}\mathbf{b}$ by Gauss-Jordan elimination.

## Solution

The columns of $A$ are $(1,2,1,1)$, $(0,1,1,1)$, and $(-1,-2,0,-1)$, so

$$A^{T}A=\begin{bmatrix} 7 & 4 & -6 \\ 4 & 3 & -3 \\ -6 & -3 & 6 \end{bmatrix}, \qquad A^{T}\mathbf{b}=\begin{bmatrix} 18 \\ 12 \\ -9 \end{bmatrix}.$$

Reducing the augmented matrix of the normal system gives

$$\left[\begin{array}{ccc|c} 7 & 4 & -6 & 18 \\ 4 & 3 & -3 & 12 \\ -6 & -3 & 6 & -9 \end{array}\right] \longrightarrow \left[\begin{array}{ccc|c} 1 & 0 & 0 & 12 \\ 0 & 1 & 0 & -3 \\ 0 & 0 & 1 & 9 \end{array}\right].$$

Hence the least squares solution is

$$\mathbf{x}=(12,-3,9).$$
