---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q231"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q231.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, find the associated normal equation.

$$\begin{bmatrix} 1 & -1 \\ 2 & 3 \\ 4 & 5 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 2 \\ -1 \\ 5 \end{bmatrix}$$

## Hint

The normal equation of $A\mathbf{x}=\mathbf{b}$ is $A^{T}A\mathbf{x}=A^{T}\mathbf{b}$. Compute the two products with the given $A$ and $\mathbf{b}$.

## Solution

Write the system as $A\mathbf{x}=\mathbf{b}$ with

$$A=\begin{bmatrix} 1 & -1 \\ 2 & 3 \\ 4 & 5 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} 2 \\ -1 \\ 5 \end{bmatrix}.$$

Then

$$A^{T}A=\begin{bmatrix} 1 & 2 & 4 \\ -1 & 3 & 5 \end{bmatrix}\begin{bmatrix} 1 & -1 \\ 2 & 3 \\ 4 & 5 \end{bmatrix}=\begin{bmatrix} 21 & 25 \\ 25 & 35 \end{bmatrix}$$

and

$$A^{T}\mathbf{b}=\begin{bmatrix} 1 & 2 & 4 \\ -1 & 3 & 5 \end{bmatrix}\begin{bmatrix} 2 \\ -1 \\ 5 \end{bmatrix}=\begin{bmatrix} 20 \\ 20 \end{bmatrix}.$$

So the associated normal equation is

$$\begin{bmatrix} 21 & 25 \\ 25 & 35 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}=\begin{bmatrix} 20 \\ 20 \end{bmatrix}.$$
