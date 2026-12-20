---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q238"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.8, Exercise Set 1.8"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es18"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q238.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 97 / book p. 83)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_A:R^3\to R^3$ be multiplication by
$$A=\begin{bmatrix}-1&3&0\\2&1&2\\4&5&-3\end{bmatrix}$$
and let $\mathbf{e}_1$, $\mathbf{e}_2$, and $\mathbf{e}_3$ be the standard basis vectors for $R^3$. Find the following vectors by inspection.

(a) $T_A(\mathbf{e}_1)$, $T_A(\mathbf{e}_2)$, and $T_A(\mathbf{e}_3)$

(b) $T_A(\mathbf{e}_1+\mathbf{e}_2+\mathbf{e}_3)$

(c) $T_A(7\mathbf{e}_3)$

## Hint

$T_A(\mathbf{e}_j)$ is the $j$th column of $A$.

## Solution

(a) $T_A(\mathbf{e}_1)=\begin{bmatrix}-1\\2\\4\end{bmatrix}$, $T_A(\mathbf{e}_2)=\begin{bmatrix}3\\1\\5\end{bmatrix}$, $T_A(\mathbf{e}_3)=\begin{bmatrix}0\\2\\-3\end{bmatrix}$.

(b) By additivity, $T_A(\mathbf{e}_1+\mathbf{e}_2+\mathbf{e}_3)=\begin{bmatrix}-1\\2\\4\end{bmatrix}+\begin{bmatrix}3\\1\\5\end{bmatrix}+\begin{bmatrix}0\\2\\-3\end{bmatrix}=\begin{bmatrix}2\\5\\6\end{bmatrix}$.

(c) By homogeneity, $T_A(7\mathbf{e}_3)=7\begin{bmatrix}0\\2\\-3\end{bmatrix}=\begin{bmatrix}0\\14\\-21\end{bmatrix}$.
