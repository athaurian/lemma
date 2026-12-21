---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q237"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q237.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 3"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q233"
has_diagram: false
---

## Problem

In Exercises 7-10, find the least squares error vector and least squares error of the stated equation. Verify that the least squares error vector is orthogonal to the column space of $A$.

The equation in Exercise 3.

## Hint

With the least squares solution $\mathbf{x}$ already known, the error vector is $\mathbf{b}-A\mathbf{x}$ and the least squares error is its norm. Orthogonality to the column space means $A^{T}(\mathbf{b}-A\mathbf{x})=\mathbf{0}$.

## Solution

Exercise 3 gives

$$A=\begin{bmatrix} 1 & -1 \\ 2 & 3 \\ 4 & 5 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} 2 \\ -1 \\ 5 \end{bmatrix}, \qquad \mathbf{x}=\left(\frac{20}{11}, -\frac{8}{11}\right).$$

Then

$$A\mathbf{x}=\begin{bmatrix} 20/11+8/11 \\ 40/11-24/11 \\ 80/11-40/11 \end{bmatrix}=\begin{bmatrix} 28/11 \\ 16/11 \\ 40/11 \end{bmatrix},$$

so the least squares error vector is

$$\mathbf{e}=\mathbf{b}-A\mathbf{x}=\begin{bmatrix} 2-28/11 \\ -1-16/11 \\ 5-40/11 \end{bmatrix}=\begin{bmatrix} -6/11 \\ -27/11 \\ 15/11 \end{bmatrix}.$$

The least squares error is

$$\|\mathbf{e}\|=\frac{\sqrt{(-6)^{2}+(-27)^{2}+15^{2}}}{11}=\frac{\sqrt{990}}{11}=\frac{3\sqrt{110}}{11}.$$

Finally,

$$A^{T}\mathbf{e}=\begin{bmatrix} 1 & 2 & 4 \\ -1 & 3 & 5 \end{bmatrix}\begin{bmatrix} -6/11 \\ -27/11 \\ 15/11 \end{bmatrix}=\begin{bmatrix} (-6-54+60)/11 \\ (6-81+75)/11 \end{bmatrix}=\begin{bmatrix} 0 \\ 0 \end{bmatrix},$$

so $\mathbf{e}$ is orthogonal to every column of $A$, hence to the column space.
