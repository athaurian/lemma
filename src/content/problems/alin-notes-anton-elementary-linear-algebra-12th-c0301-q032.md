---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q032"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 32
question_label: "4.9 Exercise 32"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

32. Let
$$A = \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \end{bmatrix}.$$
Show that $A$ has rank 2 if and only if one or more of the following determinants is nonzero.
$$\begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix},\qquad \begin{vmatrix} a_{11} & a_{13} \\ a_{21} & a_{23} \end{vmatrix},\qquad \begin{vmatrix} a_{12} & a_{13} \\ a_{22} & a_{23} \end{vmatrix}$$

## Hint

These determinants are the $2 \times 2$ minors of $A$, one for each pair of columns. Relate the rank of $A$ to the linear independence of its columns.

## Solution

Let $\mathbf{c}_1, \mathbf{c}_2, \mathbf{c}_3$ be the columns of $A$, which are vectors in $\mathbb{R}^2$. The three determinants are $D_{12} = \det[\mathbf{c}_1\ \mathbf{c}_2]$, $D_{13} = \det[\mathbf{c}_1\ \mathbf{c}_3]$, $D_{23} = \det[\mathbf{c}_2\ \mathbf{c}_3]$.

Since $m = 2$, $\operatorname{rank}(A) \le 2$.

$(\Rightarrow)$ If $\operatorname{rank}(A) = 2$, then the column space has dimension 2, so some two columns are linearly independent. For that pair the corresponding $2 \times 2$ determinant is nonzero.

$(\Leftarrow)$ If some determinant, say $D_{12}$, is nonzero, then $\mathbf{c}_1$ and $\mathbf{c}_2$ are linearly independent, so the column space has dimension at least 2, hence exactly 2, and $\operatorname{rank}(A) = 2$.

Therefore $A$ has rank 2 if and only if at least one of the three determinants is nonzero.
