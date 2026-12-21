---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q232"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q232.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, find the associated normal equation.

$$\begin{bmatrix} 2 & -1 & 0 \\ 3 & 1 & 2 \\ -1 & 4 & 5 \\ 1 & 2 & 4 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} -1 \\ 0 \\ 1 \\ 2 \end{bmatrix}$$

## Hint

For $A\mathbf{x}=\mathbf{b}$, the normal equation is $A^{T}A\mathbf{x}=A^{T}\mathbf{b}$. Here $A$ is $4\times 3$, so $A^{T}A$ is $3\times 3$.

## Solution

Write the system as $A\mathbf{x}=\mathbf{b}$ with

$$A=\begin{bmatrix} 2 & -1 & 0 \\ 3 & 1 & 2 \\ -1 & 4 & 5 \\ 1 & 2 & 4 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} -1 \\ 0 \\ 1 \\ 2 \end{bmatrix}.$$

Multiplying $A^{T}$ by $A$ gives

$$A^{T}A=\begin{bmatrix} 15 & -1 & 5 \\ -1 & 22 & 30 \\ 5 & 30 & 45 \end{bmatrix}$$

and

$$A^{T}\mathbf{b}=\begin{bmatrix} -1 \\ 9 \\ 13 \end{bmatrix}.$$

So the associated normal equation is

$$\begin{bmatrix} 15 & -1 & 5 \\ -1 & 22 & 30 \\ 5 & 30 & 45 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}=\begin{bmatrix} -1 \\ 9 \\ 13 \end{bmatrix}.$$
