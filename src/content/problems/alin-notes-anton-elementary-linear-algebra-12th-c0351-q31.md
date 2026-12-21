---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 31
question_label: "Chapter 5 Supplementary Exercise 8"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 7"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q30"
    excerpt: "Cayley–Hamilton Theorem: if $c_0 + c_1\\lambda + \\cdots + c_{n-1}\\lambda^{n-1} + \\lambda^n = 0$ is the characteristic equation of $A$, then $c_0I + c_1A + \\cdots + c_{n-1}A^{n-1} + A^n = 0$."
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 8–10, use the Cayley–Hamilton Theorem, stated in Exercise 7.

a. Use Exercise 28 of Section 5.1 to establish the Cayley–Hamilton Theorem for $2 \times 2$ matrices.

b. Prove the Cayley–Hamilton Theorem for $n \times n$ diagonalizable matrices.

## Hint

For (a) compute the characteristic polynomial of $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ and substitute the matrix. For (b) conjugate by the matrix that diagonalizes $A$.

## Solution

a. Let $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. Then $p(\lambda) = \lambda^2 - (a+d)\lambda + (ad-bc)$, and since

$$A^2 = \begin{bmatrix} a^2+bc & b(a+d) \\ c(a+d) & d^2+bc \end{bmatrix} = (a+d)\begin{bmatrix} a & b \\ c & d \end{bmatrix} - (ad-bc)\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},$$

we have $A^2 - (a+d)A + (ad-bc)I = 0$, which is $p(A) = 0$.

b. If $A$ is diagonalizable, then $A = PDP^{-1}$ with $D = \operatorname{diag}(\lambda_1, \ldots, \lambda_n)$ diagonal. For any polynomial $p$,

$$p(A) = P\,p(D)\,P^{-1},$$

and $p(D) = \operatorname{diag}(p(\lambda_1), \ldots, p(\lambda_n))$ is the zero matrix because each $\lambda_i$ is a root of the characteristic polynomial. Hence $p(A) = 0$.

