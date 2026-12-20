---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q149"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q149.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 80 / book p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

Consider the matrices
$$A=\begin{bmatrix}2&1&2\\2&2&-2\\3&1&1\end{bmatrix}\quad\text{and}\quad\mathbf{x}=\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}$$

(a) Show that the equation $A\mathbf{x}=\mathbf{x}$ can be rewritten as $(A-I)\mathbf{x}=0$ and use this result to solve $A\mathbf{x}=\mathbf{x}$ for $\mathbf{x}$.

(b) Solve $A\mathbf{x}=4\mathbf{x}$.

## Hint

Bring all terms to one side: $A\mathbf{x}-\mathbf{x}=(A-I)\mathbf{x}$.

## Solution

(a) $A\mathbf{x}=\mathbf{x}$ is equivalent to $A\mathbf{x}-I\mathbf{x}=0$, that is $(A-I)\mathbf{x}=0$. Reducing $A-I=\begin{bmatrix}1&1&2\\2&1&-2\\3&1&0\end{bmatrix}$ gives only the trivial solution $\mathbf{x}=\begin{bmatrix}0\\0\\0\end{bmatrix}$.

(b) $A\mathbf{x}=4\mathbf{x}$ is equivalent to $(A-4I)\mathbf{x}=0$. Reducing $A-4I$ gives the general solution
$$\mathbf{x}=t\begin{bmatrix}1\\0\\1\end{bmatrix},\quad t\ \text{arbitrary}.$$
