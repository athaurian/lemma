---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q99"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 99
question_label: "4.7 Exercise 4"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q99.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 275 / book p. 261)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Repeat the directions of Exercise 3 with the same vector $\mathbf{w}$, but with
$$\mathbf{u}_1 = \begin{bmatrix} -3 \\ 0 \\ -3 \end{bmatrix}, \quad \mathbf{u}_2 = \begin{bmatrix} -3 \\ 2 \\ -1 \end{bmatrix}, \quad \mathbf{u}_3 = \begin{bmatrix} 1 \\ 6 \\ -1 \end{bmatrix},$$
$$\mathbf{u}'_1 = \begin{bmatrix} -6 \\ -6 \\ 0 \end{bmatrix}, \quad \mathbf{u}'_2 = \begin{bmatrix} -2 \\ -6 \\ 4 \end{bmatrix}, \quad \mathbf{u}'_3 = \begin{bmatrix} -2 \\ -3 \\ 7 \end{bmatrix}.$$

## Hint

Use the same formulas as in Exercise 3, $P_{B \to B'} = U'^{-1}U$ and $[\mathbf{w}]_{B'} = P_{B \to B'}[\mathbf{w}]_B$.

## Solution

$$U = \begin{bmatrix} -3 & -3 & 1 \\ 0 & 2 & 6 \\ -3 & -1 & -1 \end{bmatrix}, \qquad U' = \begin{bmatrix} -6 & -2 & -2 \\ -6 & -6 & -3 \\ 0 & 4 & 7 \end{bmatrix}.$$

**a.** $P_{B \to B'} = U'^{-1}U = \begin{bmatrix} \frac{3}{4} & \frac{3}{4} & \frac{1}{12} \\ -\frac{3}{4} & -\frac{17}{12} & -\frac{17}{12} \\ 0 & \frac{2}{3} & \frac{2}{3} \end{bmatrix}$.

**b.** $[\mathbf{w}]_B = U^{-1}\mathbf{w} = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}$, so
$$[\mathbf{w}]_{B'} = P_{B \to B'}[\mathbf{w}]_B = \begin{bmatrix} \frac{19}{12} \\ -\frac{43}{12} \\ \frac{4}{3} \end{bmatrix}.$$

**c.** Directly, $U'^{-1}\mathbf{w} = \begin{bmatrix} \frac{19}{12} \\ -\frac{43}{12} \\ \frac{4}{3} \end{bmatrix}$, which agrees.
