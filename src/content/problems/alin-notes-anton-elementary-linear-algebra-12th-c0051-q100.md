---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 61
question_label: "T2"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q100.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 67)"
rubric_files: []
has_diagram: false
---

## Problem

T2. In each part use your technology utility to make a conjecture about the form of $A^n$ for positive integer powers of $n$.

(a) $A=\begin{bmatrix}a&1\\0&a\end{bmatrix}$
(b) $A=\begin{bmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{bmatrix}$

## Hint

Compute small powers and recognize the pattern: a Jordan-type block in (a), rotations adding angles in (b).

## Solution

(a) Conjecture: $A^n=\begin{bmatrix}a^n&na^{n-1}\\0&a^n\end{bmatrix}$. It holds for $n=1$, and if it holds for $n$, then
$$A^{n+1}=\begin{bmatrix}a^n&na^{n-1}\\0&a^n\end{bmatrix}\begin{bmatrix}a&1\\0&a\end{bmatrix}=\begin{bmatrix}a^{n+1}&a^n+na^n\\0&a^{n+1}\end{bmatrix}=\begin{bmatrix}a^{n+1}&(n+1)a^n\\0&a^{n+1}\end{bmatrix}.$$

(b) Conjecture: $A^n=\begin{bmatrix}\cos n\theta&\sin n\theta\\-\sin n\theta&\cos n\theta\end{bmatrix}$. This follows from the addition formulas for sine and cosine, since multiplying by $A$ rotates by $-\theta$ and $n$ successive rotations give angle $-n\theta$.
