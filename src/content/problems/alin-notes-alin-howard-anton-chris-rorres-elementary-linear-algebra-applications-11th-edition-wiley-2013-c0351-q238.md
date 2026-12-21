---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q238"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q238.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 4"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q234"
has_diagram: false
---

## Problem

In Exercises 7-10, find the least squares error vector and least squares error of the stated equation. Verify that the least squares error vector is orthogonal to the column space of $A$.

The equation in Exercise 4.

## Hint

Use the least squares solution from Exercise 4. The error vector is $\mathbf{b}-A\mathbf{x}$, its length is the least squares error, and $A^{T}(\mathbf{b}-A\mathbf{x})=\mathbf{0}$ proves orthogonality to the column space.

## Solution

Exercise 4 gives

$$A=\begin{bmatrix} 2 & -2 \\ 1 & 1 \\ 3 & 1 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} 2 \\ -1 \\ 1 \end{bmatrix}, \qquad \mathbf{x}=\left(\frac{3}{7}, -\frac{2}{3}\right).$$

Then

$$A\mathbf{x}=\begin{bmatrix} 6/7+4/3 \\ 3/7-2/3 \\ 9/7-2/3 \end{bmatrix}=\begin{bmatrix} 46/21 \\ -5/21 \\ 13/21 \end{bmatrix},$$

so the least squares error vector is

$$\mathbf{e}=\mathbf{b}-A\mathbf{x}=\begin{bmatrix} 2-46/21 \\ -1+5/21 \\ 1-13/21 \end{bmatrix}=\begin{bmatrix} -4/21 \\ -16/21 \\ 8/21 \end{bmatrix}.$$

The least squares error is

$$\|\mathbf{e}\|=\frac{\sqrt{(-4)^{2}+(-16)^{2}+8^{2}}}{21}=\frac{\sqrt{336}}{21}=\frac{4\sqrt{21}}{21}.$$

For orthogonality,

$$A^{T}\mathbf{e}=\begin{bmatrix} 2 & 1 & 3 \\ -2 & 1 & 1 \end{bmatrix}\begin{bmatrix} -4/21 \\ -16/21 \\ 8/21 \end{bmatrix}=\begin{bmatrix} (-8-16+24)/21 \\ (8-16+8)/21 \end{bmatrix}=\begin{bmatrix} 0 \\ 0 \end{bmatrix},$$

so $\mathbf{e}$ is orthogonal to the column space of $A$.
