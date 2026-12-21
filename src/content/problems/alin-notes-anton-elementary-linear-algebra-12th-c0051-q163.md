---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q163"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 27
question_label: "T2"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q163.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

T2. Let
$$A=\begin{bmatrix}1&-2&2\\4&5&1\\0&3&-1\end{bmatrix},\quad B_1=\begin{bmatrix}0\\1\\7\end{bmatrix},\quad B_2=\begin{bmatrix}11\\5\\3\end{bmatrix},\quad B_3=\begin{bmatrix}1\\-4\\2\end{bmatrix}$$

Solve the linear systems $Ax=B_1$, $Ax=B_2$, $Ax=B_3$ using the method of Example 2.

## Hint

The three systems share the coefficient matrix $A$, so form one augmented matrix $[A\mid B_1\ B_2\ B_3]$ and reduce it once.

## Solution

Since $\det A=8\neq0$, $A$ is invertible and each system has a unique solution. Form the combined augmented matrix and reduce it to reduced row echelon form:
$$\left[\begin{array}{ccc|ccc}1&-2&2&0&11&1\\4&5&1&1&5&-4\\0&3&-1&7&3&2\end{array}\right]\longrightarrow\left[\begin{array}{ccc|ccc}1&0&0&-10&-13&-6\\0&1&0&6&\frac{15}{2}&\frac{11}{4}\\0&0&1&11&\frac{39}{2}&\frac{25}{4}\end{array}\right].$$

Reading the last three columns gives the three solutions:
$$Ax=B_1:\ x=\begin{bmatrix}-10\\6\\11\end{bmatrix},\qquad Ax=B_2:\ x=\begin{bmatrix}-13\\\frac{15}{2}\\\frac{39}{2}\end{bmatrix},\qquad Ax=B_3:\ x=\begin{bmatrix}-6\\\frac{11}{4}\\\frac{25}{4}\end{bmatrix}.$$
