---
id: "alin-ik22-lk-05-q10"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 10
question_label: "10"
language: "id"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan sistem persamaan linear $Ax = b$, dengan $A$ matriks berordo $m \times n$

a. Penyelesaian kuadrat terkecil dari sistem persamaan linear tersebut adalah .............................

b. Masalah umum kuadrat terkecil adalah .......................

c. Persamaan normal sistem persamaan linear di atas adalah ……………

d. Ciri-ciri persamaan normal sistem persamaan linear tersebut:
1) konsisten,
2) terdiri dari … persamaan, dan melibatkan…. unknown.

e. Persamaan normal pasti konsisten karena ..........................

## Hint

The least squares problem looks for the $x$ whose image $Ax$ is closest to $b$. The normal equations come from making the residual $b - Ax$ orthogonal to the columns of $A$.

## Solution

a. The least squares solution is the vector $\hat{x}$ that minimizes $\|Ax - b\|$. When $A^T A$ is invertible it is
$$\hat{x} = (A^T A)^{-1} A^T b,$$
and in general it is any solution of the normal equations $A^T A x = A^T b$.

b. The general least squares problem is: given $A \in M_{m \times n}$ and $b \in \mathbb{R}^m$ for which $Ax = b$ may have no solution, find $x$ that minimizes the distance $\|Ax - b\|$, that is, find the point of $\operatorname{Col}(A)$ closest to $b$ and a vector $x$ mapping to it.

c. The normal equations are $A^T A x = A^T b$.

d. 2) The normal equations consist of $n$ equations and involve the $n$ unknowns $x_1, \dots, x_n$, since $A^T A$ is an $n \times n$ matrix.

e. The normal equations are always consistent because $A^T b$ lies in $\operatorname{Col}(A^T)$, and $\operatorname{Col}(A^T) = \operatorname{Col}(A^T A)$.

The reason is that $A$ and $A^T A$ have the same null space. If $A^T A x = 0$, then
$$0 = x^T A^T A x = (Ax)^T (Ax) = \|Ax\|^2,$$
so $Ax = 0$. The reverse inclusion is clear. Both matrices have $n$ columns, so they also have the same rank, and since $\operatorname{Col}(A^T A) \subseteq \operatorname{Col}(A^T)$, the two column spaces are equal. Hence $A^T b$ is in the column space of $A^T A$, and the system $A^T A x = A^T b$ has a solution.

The normal equations are exactly the condition that the residual is orthogonal to the columns of $A$:
$$A^T(b - Ax) = A^T b - A^T A x = 0.$$