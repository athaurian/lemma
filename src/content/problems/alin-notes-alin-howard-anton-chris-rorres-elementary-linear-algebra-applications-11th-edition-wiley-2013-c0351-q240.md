---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q240"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q240.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 6"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q236"
has_diagram: false
---

## Problem

In Exercises 7-10, find the least squares error vector and least squares error of the stated equation. Verify that the least squares error vector is orthogonal to the column space of $A$.

The equation in Exercise 6.

## Hint

Use the least squares solution from Exercise 6. The error vector is $\mathbf{b}-A\mathbf{x}$, its length is the least squares error, and orthogonality to the column space is the identity $A^{T}\mathbf{e}=\mathbf{0}$.

## Solution

Exercise 6 gives

$$A=\begin{bmatrix} 2 & 0 & -1 \\ 1 & -2 & 2 \\ 2 & -1 & 0 \\ 0 & 1 & -1 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} 0 \\ 6 \\ 0 \\ 6 \end{bmatrix}, \qquad \mathbf{x}=\begin{bmatrix} 14 \\ 30 \\ 26 \end{bmatrix}.$$

Then

$$A\mathbf{x}=\begin{bmatrix} 28-26 \\ 14-60+52 \\ 28-30 \\ 30-26 \end{bmatrix}=\begin{bmatrix} 2 \\ 6 \\ -2 \\ 4 \end{bmatrix},$$

so the least squares error vector is

$$\mathbf{e}=\mathbf{b}-A\mathbf{x}=\begin{bmatrix} -2 \\ 0 \\ 2 \\ 2 \end{bmatrix}.$$

The least squares error is

$$\|\mathbf{e}\|=\sqrt{4+0+4+4}=\sqrt{12}=2\sqrt{3}.$$

For orthogonality,

$$A^{T}\mathbf{e}=\begin{bmatrix} 2 & 1 & 2 & 0 \\ 0 & -2 & -1 & 1 \\ -1 & 2 & 0 & -1 \end{bmatrix}\begin{bmatrix} -2 \\ 0 \\ 2 \\ 2 \end{bmatrix}=\begin{bmatrix} -4+0+4+0 \\ 0+0-2+2 \\ 2+0+0-2 \end{bmatrix}=\begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix},$$

so $\mathbf{e}$ is orthogonal to the column space of $A$.
