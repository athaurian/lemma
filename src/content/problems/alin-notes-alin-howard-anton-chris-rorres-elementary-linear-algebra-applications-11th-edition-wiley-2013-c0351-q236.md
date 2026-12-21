---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q236"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q236.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, find the least squares solution of the equation $A\mathbf{x}=\mathbf{b}$.

$$A=\begin{bmatrix} 2 & 0 & -1 \\ 1 & -2 & 2 \\ 2 & -1 & 0 \\ 0 & 1 & -1 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} 0 \\ 6 \\ 0 \\ 6 \end{bmatrix}$$

## Hint

Solve the normal equation $A^{T}A\mathbf{x}=A^{T}\mathbf{b}$.

## Solution

The columns of $A$ are $(2,1,2,0)$, $(0,-2,-1,1)$, and $(-1,2,0,-1)$, so

$$A^{T}A=\begin{bmatrix} 9 & -4 & 0 \\ -4 & 6 & -5 \\ 0 & -5 & 6 \end{bmatrix}, \qquad A^{T}\mathbf{b}=\begin{bmatrix} 6 \\ -6 \\ 6 \end{bmatrix}.$$

Reducing the augmented matrix

$$\left[\begin{array}{ccc|c} 9 & -4 & 0 & 6 \\ -4 & 6 & -5 & -6 \\ 0 & -5 & 6 & 6 \end{array}\right]$$

by Gauss-Jordan elimination gives $x_1=14$, $x_2=30$, $x_3=26$. Indeed,

$$9(14)-4(30)=6, \qquad -4(14)+6(30)-5(26)=-6, \qquad -5(30)+6(26)=6.$$

Thus the least squares solution is

$$\mathbf{x}=(14,30,26).$$
