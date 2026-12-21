---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q73.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Let

$$A = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}.$$

(a) Show that

$$A^2 = \begin{bmatrix} \cos 2\theta & -\sin 2\theta \\ \sin 2\theta & \cos 2\theta \end{bmatrix} \quad \text{and} \quad A^3 = \begin{bmatrix} \cos 3\theta & -\sin 3\theta \\ \sin 3\theta & \cos 3\theta \end{bmatrix}.$$

(b) Based on your answer to part (a), make a guess at the form of the matrix $A^n$ for any positive integer $n$.

(c) By considering the geometric effect of multiplication by $A$, obtain the result in part (b) geometrically.

## Hint

Multiply the matrices using the addition formulas for sine and cosine. Geometrically, $A$ rotates the plane through the angle $\theta$.

## Solution

(a) Using $\cos\alpha\cos\beta - \sin\alpha\sin\beta = \cos(\alpha + \beta)$ and $\sin\alpha\cos\beta + \cos\alpha\sin\beta = \sin(\alpha + \beta)$,

$$A^2 = \begin{bmatrix} \cos^2\theta - \sin^2\theta & -2\sin\theta\cos\theta \\ 2\sin\theta\cos\theta & \cos^2\theta - \sin^2\theta \end{bmatrix} = \begin{bmatrix} \cos 2\theta & -\sin 2\theta \\ \sin 2\theta & \cos 2\theta \end{bmatrix},$$

and multiplying once more by $A$ gives

$$A^3 = \begin{bmatrix} \cos 3\theta & -\sin 3\theta \\ \sin 3\theta & \cos 3\theta \end{bmatrix}.$$

(b) $A^n = \begin{bmatrix} \cos n\theta & -\sin n\theta \\ \sin n\theta & \cos n\theta \end{bmatrix}$ for every positive integer $n$.

(c) Multiplication by $A$ rotates each vector counterclockwise through the angle $\theta$. Applying it $n$ times rotates through $n\theta$, so $A^n$ is the rotation matrix for the angle $n\theta$, which is exactly the formula in (b).
