---
id: "alin-slides-08-2b-inverse-matriks-feb-2023-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian b) (08_2b, Feb 2023)"
paper_slug: "alin-slides-08-2b-inverse-matriks-feb-2023"
question_number: 2
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-08-2b-inverse-matriks-feb-2023-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/08_2b Inverse Matriks Feb 2023.pptx (slide 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The equation images for parts e and f are identical in the source deck, so both parts show the same matrix."
---

## Problem

Latihan 2.

1. Kapan matriks $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ TIDAK mempunyai inverse?

2. Tentukan inverse matriks berikut ini:

a. $\begin{pmatrix} 5 & 1 \\ 1 & 2 \end{pmatrix}$

b. $\begin{pmatrix} 0 & 1 \\ 0 & 2 \end{pmatrix}$

c. $\begin{pmatrix} 0 & 0 \\ 4 & 1 \end{pmatrix}$

d. $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$

e. $\begin{pmatrix} 1 & 2 \\ 10 & 20 \end{pmatrix}$

f. $\begin{pmatrix} 1 & 2 \\ 10 & 20 \end{pmatrix}$

## Hint

A $2 \times 2$ matrix has an inverse exactly when $ad - bc \neq 0$. Compute that number first for each part, and only then apply $\frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.

## Solution

1. The matrix $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ has no inverse when $ad - bc = 0$, that is, when its determinant is zero.

2. Using $A^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ when $ad - bc \neq 0$.

a. $ad - bc = 5 \cdot 2 - 1 \cdot 1 = 9$, so
$$\begin{pmatrix} 5 & 1 \\ 1 & 2 \end{pmatrix}^{-1} = \frac{1}{9}\begin{pmatrix} 2 & -1 \\ -1 & 5 \end{pmatrix} = \begin{pmatrix} \frac{2}{9} & -\frac{1}{9} \\ -\frac{1}{9} & \frac{5}{9} \end{pmatrix}.$$

b. $ad - bc = 0 \cdot 2 - 1 \cdot 0 = 0$, so $\begin{pmatrix} 0 & 1 \\ 0 & 2 \end{pmatrix}$ has no inverse.

c. $ad - bc = 0 \cdot 1 - 0 \cdot 4 = 0$, so $\begin{pmatrix} 0 & 0 \\ 4 & 1 \end{pmatrix}$ has no inverse.

d. $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ is the identity, so its inverse is itself, $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$.

e. $ad - bc = 1 \cdot 20 - 2 \cdot 10 = 0$, so $\begin{pmatrix} 1 & 2 \\ 10 & 20 \end{pmatrix}$ has no inverse.

f. This part shows the same matrix as part e, so it also has no inverse since $1 \cdot 20 - 2 \cdot 10 = 0$.
