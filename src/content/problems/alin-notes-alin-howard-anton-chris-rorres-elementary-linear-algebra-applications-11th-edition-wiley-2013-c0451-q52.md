---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 49
question_label: "TF"
language: "en"
topics:
  - "inner-product-spaces"
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: ["F", "F", "T", "F", "F"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

True-False Exercises

TF. In parts (a)-(e) determine whether the statement is true or false, and justify your answer.

(a) The matrix $\begin{bmatrix} 0 & i \\ i & 2 \end{bmatrix}$ is Hermitian.

(b) The matrix $\begin{bmatrix} -\dfrac{i}{\sqrt{2}} & \dfrac{i}{\sqrt{6}} & \dfrac{i}{\sqrt{3}} \\[2mm] 0 & -\dfrac{i}{\sqrt{6}} & \dfrac{i}{\sqrt{3}} \\[2mm] \dfrac{i}{\sqrt{2}} & \dfrac{i}{\sqrt{6}} & \dfrac{i}{\sqrt{3}} \end{bmatrix}$ is unitary.

(c) The conjugate transpose of a unitary matrix is unitary.

(d) Every unitarily diagonalizable matrix is Hermitian.

(e) A positive integer power of a skew-Hermitian matrix is skew-Hermitian.

## Hint

Test each claim on its definition: Hermitian means $A^{*} = A$, unitary means $A^{*}A = I$, and diagonal entries of a Hermitian matrix must be real.

## Solution

(a) **False.** For $A = \begin{bmatrix} 0 & i \\ i & 2 \end{bmatrix}$ we have $a_{21} = i$ while $\overline{a_{12}} = \overline{i} = -i$. Since $a_{21} \neq \overline{a_{12}}$, $A$ is not Hermitian.

(b) **False.** The second column is $\frac{1}{\sqrt6}(i,\ -i,\ i)$, whose norm is $\sqrt{\frac{3}{6}} = \frac{1}{\sqrt2} \neq 1$. So the columns are not orthonormal and the matrix is not unitary.

(c) **True.** If $A$ is unitary then $AA^{*} = A^{*}A = I$. Applying this to $A^{*}$ and using $(A^{*})^{*} = A$, $A^{*}(A^{*})^{*} = A^{*}A = I$ and $(A^{*})^{*}A^{*} = AA^{*} = I$, so $A^{*}$ is unitary.

(d) **False.** The matrix $A = \begin{bmatrix} 1 & 0 \\ 0 & i \end{bmatrix}$ is unitary (its columns are orthonormal), hence unitarily diagonalizable (already diagonal with $P = I$), but it is not Hermitian because $a_{22} = i$ is not real.

(e) **False.** The matrix $A = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$ is skew-Hermitian, since $A^{*} = -A$. But $A^2 = -I$, which is Hermitian rather than skew-Hermitian: $(-I)^{*} = -I \neq I = -(-I)$.
