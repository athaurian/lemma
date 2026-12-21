---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 53
question_label: "4.8 Exercise 22"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 271 / book p. 257)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let

$$A = \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \end{bmatrix}.$$

Show that $A$ has rank 2 if and only if one or more of the following determinants is nonzero.

$$\begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix}, \quad \begin{vmatrix} a_{11} & a_{13} \\ a_{21} & a_{23} \end{vmatrix}, \quad \begin{vmatrix} a_{12} & a_{13} \\ a_{22} & a_{23} \end{vmatrix}$$

## Hint

A nonzero $2 \times 2$ minor is an invertible submatrix, and if every minor vanishes then every pair of columns is dependent.

## Solution

Let $\mathbf{c}_1, \mathbf{c}_2, \mathbf{c}_3$ be the columns of $A$.

($\Rightarrow$) If $\operatorname{rank}(A) = 2$, the column space has dimension 2, so some two columns, say $\mathbf{c}_i, \mathbf{c}_j$, are linearly independent. The $2 \times 2$ matrix with those columns is invertible, so its determinant is nonzero.

($\Leftarrow$) If one of the determinants is nonzero, the corresponding two columns are linearly independent, so the column space has dimension at least 2. Since $A$ has only two rows, the rank is exactly 2.

Equivalently, if all three determinants were zero, then every pair of columns would be dependent. If some column is nonzero, all columns are multiples of it and the rank is at most 1. If all columns are zero the rank is 0. So rank 2 forces at least one nonzero minor.
