---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 29
question_label: "4.7 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 262 / book p. 248)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(j) determine whether the statement is true or false, and justify your answer.

(a) The span of $\mathbf{v}_1, \ldots, \mathbf{v}_n$ is the column space of the matrix whose column vectors are $\mathbf{v}_1, \ldots, \mathbf{v}_n$.

(b) The column space of a matrix $A$ is the set of solutions of $A\mathbf{x} = \mathbf{b}$.

(c) If $R$ is the reduced row echelon form of $A$, then those column vectors of $R$ that contain the leading 1's form a basis for the column space of $A$.

(d) The set of nonzero row vectors of a matrix $A$ is a basis for the row space of $A$.

(e) If $A$ and $B$ are $n \times n$ matrices that have the same row space, then $A$ and $B$ have the same column space.

(f) If $E$ is an $m \times m$ elementary matrix and $A$ is an $m \times n$ matrix, then the null space of $EA$ is the same as the null space of $A$.

(g) If $E$ is an $m \times m$ elementary matrix and $A$ is an $m \times n$ matrix, then the row space of $EA$ is the same as the row space of $A$.

(h) If $E$ is an $m \times m$ elementary matrix and $A$ is an $m \times n$ matrix, then the column space of $EA$ is the same as the column space of $A$.

(i) The system $A\mathbf{x} = \mathbf{b}$ is inconsistent if and only if $\mathbf{b}$ is not in the column space of $A$.

(j) There is an invertible matrix $A$ and a singular matrix $B$ such that the row spaces of $A$ and $B$ are the same.

## Hint

For a false statement a single counterexample suffices. For a true statement, argue from the definitions or from the theorems of this section.

## Solution

**(a) True.** The column space is by definition the span of the column vectors, which here are $\mathbf{v}_1, \ldots, \mathbf{v}_n$.

**(b) False.** The column space is the set $\{A\mathbf{x} : \mathbf{x} \in \mathbb{R}^n\}$ of vectors $\mathbf{b}$ for which $A\mathbf{x} = \mathbf{b}$ is consistent. The set of solutions of a fixed system $A\mathbf{x} = \mathbf{b}$ is a different set, living in $\mathbb{R}^n$.

**(c) False.** Those columns of $R$ form a basis for the column space of $R$, not of $A$. The corresponding columns of $A$ form a basis for the column space of $A$.

**(d) False.** The nonzero rows span the row space, but they need not be independent. For $A = \begin{bmatrix} 1 & 0 \\ 2 & 0 \end{bmatrix}$ both rows are nonzero, yet $(2, 0) = 2(1, 0)$.

**(e) False.** Let $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0 \\ 1 & 0 \end{bmatrix}$. Both have row space $\operatorname{span}\{(1, 0)\}$, but $A$ has column space $\operatorname{span}\{(1, 0)\}$ while $B$ has column space $\operatorname{span}\{(1, 1)\}$.

**(f) True.** Elementary matrices are invertible, and $EA\mathbf{x} = \mathbf{0} \iff A\mathbf{x} = \mathbf{0}$.

**(g) True.** This is Theorem 4.7.4.

**(h) False.** For $A = \begin{bmatrix} 1 & 3 \\ 2 & 6 \end{bmatrix}$ and $E = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}$, $EA = \begin{bmatrix} 1 & 3 \\ 0 & 0 \end{bmatrix}$. The column space of $A$ is spanned by $(1, 2)$ while that of $EA$ is spanned by $(1, 0)$.

**(i) True.** $A\mathbf{x} = \mathbf{b}$ is consistent exactly when $\mathbf{b}$ is in the column space of $A$.

**(j) False.** If $A$ is $n \times n$ and invertible then its row space is $\mathbb{R}^n$. A matrix with row space $\mathbb{R}^n$ has rank $n$ and is therefore invertible, never singular.
