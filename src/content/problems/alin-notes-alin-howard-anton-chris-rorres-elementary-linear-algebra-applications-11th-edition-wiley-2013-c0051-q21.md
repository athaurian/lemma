---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

How many $3\times3$ matrices $A$ can you find for which the equation is satisfied for all choices of $x$, $y$, and $z$?
$$A\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}xy\\0\\0\end{bmatrix}$$

## Hint

If $A$ existed, the map would be linear, so compare it with what linearity requires at $\begin{bmatrix}1\\1\\0\end{bmatrix}$.

## Solution

There is no such matrix. If $A$ existed, the map $T(x,y,z)=A\begin{bmatrix}x\\y\\z\end{bmatrix}$ would satisfy $T(\mathbf{u}+\mathbf{v})=T(\mathbf{u})+T(\mathbf{v})$. But
$$T\left(\begin{bmatrix}1\\1\\0\end{bmatrix}\right)=\begin{bmatrix}1\\0\\0\end{bmatrix}\neq\begin{bmatrix}0\\0\\0\end{bmatrix}=\begin{bmatrix}0\\0\\0\end{bmatrix}+\begin{bmatrix}0\\0\\0\end{bmatrix}=T\left(\begin{bmatrix}1\\0\\0\end{bmatrix}\right)+T\left(\begin{bmatrix}0\\1\\0\end{bmatrix}\right).$$
So no matrix $A$ satisfies the equation for all choices of $x,y,z$.
