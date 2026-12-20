---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q136"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q136.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 80 / book p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, solve the system by inverting the coefficient matrix and using Theorem 1.6.2.

$$\begin{aligned}x+y+z=5\\x+y-4z=10\\-4x+y+z=0\end{aligned}$$

## Hint

Write the system as $A\mathbf{x}=\mathbf{b}$ and compute $\mathbf{x}=A^{-1}\mathbf{b}$.

## Solution

Here $A=\begin{bmatrix}1&1&1\\1&1&-4\\-4&1&1\end{bmatrix}$, $\mathbf{x}=\begin{bmatrix}x\\y\\z\end{bmatrix}$, and $\mathbf{b}=\begin{bmatrix}5\\10\\0\end{bmatrix}$. Inverting $A$ and multiplying gives
$$\mathbf{x}=x=1,\ y=5,\ z=-1.$$
