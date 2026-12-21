---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

26. In each part, find a $6\times6$ matrix $[a_{ij}]$ that satisfies the stated condition. Make your answers as general as possible by using letters rather than specific numbers for the nonzero entries.

(a) $a_{ij}=0$ if $i\neq j$
(b) $a_{ij}=0$ if $i>j$
(c) $a_{ij}=0$ if $i<j$
(d) $a_{ij}=0$ if $|i-j|>1$

## Hint

Translate each condition into a shape: diagonal, upper triangular, lower triangular, or tridiagonal.

## Solution

(a) Diagonal:
$$\begin{bmatrix}a_{11}&0&0&0&0&0\\0&a_{22}&0&0&0&0\\0&0&a_{33}&0&0&0\\0&0&0&a_{44}&0&0\\0&0&0&0&a_{55}&0\\0&0&0&0&0&a_{66}\end{bmatrix}$$

(b) Upper triangular:
$$\begin{bmatrix}a_{11}&a_{12}&a_{13}&a_{14}&a_{15}&a_{16}\\0&a_{22}&a_{23}&a_{24}&a_{25}&a_{26}\\0&0&a_{33}&a_{34}&a_{35}&a_{36}\\0&0&0&a_{44}&a_{45}&a_{46}\\0&0&0&0&a_{55}&a_{56}\\0&0&0&0&0&a_{66}\end{bmatrix}$$

(c) Lower triangular:
$$\begin{bmatrix}a_{11}&0&0&0&0&0\\a_{21}&a_{22}&0&0&0&0\\a_{31}&a_{32}&a_{33}&0&0&0\\a_{41}&a_{42}&a_{43}&a_{44}&0&0\\a_{51}&a_{52}&a_{53}&a_{54}&a_{55}&0\\a_{61}&a_{62}&a_{63}&a_{64}&a_{65}&a_{66}\end{bmatrix}$$

(d) Tridiagonal:
$$\begin{bmatrix}a_{11}&a_{12}&0&0&0&0\\a_{21}&a_{22}&a_{23}&0&0&0\\0&a_{32}&a_{33}&a_{34}&0&0\\0&0&a_{43}&a_{44}&a_{45}&0\\0&0&0&a_{54}&a_{55}&a_{56}\\0&0&0&0&a_{65}&a_{66}\end{bmatrix}$$
