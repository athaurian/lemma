---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q158"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 27
question_label: "T2"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q158.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 81 / book p. 67)"
rubric_files: []
has_diagram: false
---

## Problem

Let
$$A=\begin{bmatrix}1&-2&2\\4&5&1\\0&3&-1\end{bmatrix},\quad B_1=\begin{bmatrix}0\\1\\7\end{bmatrix},\quad B_2=\begin{bmatrix}11\\5\\3\end{bmatrix},\quad B_3=\begin{bmatrix}1\\-4\\2\end{bmatrix}.$$
Solve the linear systems $A\mathbf{x}=B_1$, $A\mathbf{x}=B_2$, $A\mathbf{x}=B_3$ using the method of Example 2.

## Hint

Augment $A$ by all three right-hand sides and reduce once.

## Solution

Reducing $[A\mid B_1\mid B_2\mid B_3]$ gives
$$A\mathbf{x}=B_1:\ \mathbf{x}=\begin{bmatrix}-10\\6\\11\end{bmatrix},\quad A\mathbf{x}=B_2:\ \mathbf{x}=\begin{bmatrix}-13\\\frac{15}{2}\\\frac{39}{2}\end{bmatrix},\quad A\mathbf{x}=B_3:\ \mathbf{x}=\begin{bmatrix}-6\\\frac{11}{4}\\\frac{25}{4}\end{bmatrix}.$$
