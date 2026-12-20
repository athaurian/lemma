---
id: "alin-npc-lk-07-q15"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 4
question_label: "4"
points: 10
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 3)"
has_diagram: false
---

## Problem

4. Buktikan bahwa: SPL $A\mathbf{x} = \mathbf{0}$ hanya memiliki solusi trivial jika dan hanya jika 0 bukan merupakan nilai eigen dari $A$.

## Hint

Connect three equivalent conditions: a homogeneous system has only the trivial solution, the matrix is invertible, and its determinant is nonzero. Then relate $\det(A)$ to the characteristic polynomial at $\lambda = 0$.

## Solution

Let $A$ be an $n \times n$ matrix.

$(\Rightarrow)$ Suppose $A\mathbf{x} = \mathbf{0}$ has only the trivial solution $\mathbf{x} = \mathbf{0}$. Then the columns of $A$ are linearly independent, so $A$ is invertible and $\det(A) \neq 0$. If $0$ were an eigenvalue of $A$, there would be a vector $\mathbf{x} \neq \mathbf{0}$ with $A\mathbf{x} = 0\cdot\mathbf{x} = \mathbf{0}$, contradicting the assumption. Hence $0$ is not an eigenvalue.

$(\Leftarrow)$ Suppose $0$ is not an eigenvalue of $A$. If $A\mathbf{x} = \mathbf{0}$ had a nontrivial solution $\mathbf{x} \neq \mathbf{0}$, then $A\mathbf{x} = \mathbf{0} = 0\cdot\mathbf{x}$, so $0$ would be an eigenvalue with eigenvector $\mathbf{x}$, a contradiction. Hence the only solution is $\mathbf{x} = \mathbf{0}$.

Equivalently, the characteristic polynomial is $\det(\lambda I - A) = \lambda^{n} + c_{n-1}\lambda^{n-1} + \cdots + c_{1}\lambda + c_{0}$ with constant term $c_{0} = \det(-A) = (-1)^{n}\det(A)$. Thus $\lambda = 0$ is a root exactly when $\det(A) = 0$, that is, exactly when $A$ is not invertible.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, p. 3), bobot 10:

Misalkan $A$ adalah matriks berukuran $n \times n$. SPL $A\mathbf{x} = \mathbf{0}$ hanya memiliki solusi trivial jika dan hanya jika $A$ memiliki invers, sehingga membuktikan pernyataan di atas sama saja dengan membuktikan pernyataan $A$ memiliki invers jika dan hanya jika $0$ bukan merupakan nilai eigen dari $A$.

Selanjutnya perhatikan polinom karakteristik dari $A$, yaitu $\det(\lambda I - A) = \lambda^{n} + c_{1}\lambda^{n-1} + \cdots + c_{n} = 0$. Misalkan $\lambda = 0$ maka $\det(\lambda I - A) = \det(-A) = (-1)^{n}\det(A) = c_{n}$. Sehingga $\lambda = 0$ akan menjadi nilai eigen dari $A$ jika dan hanya jika $\det(A) = c_{n} = 0$ ($A$ tidak memiliki invers). Kontrapositif dari pernyataan tersebut adalah $\lambda = 0$ bukan nilai eigen dari $A$ jika dan hanya jika $A$ memiliki invers.

Telah terbukti SPL $A\mathbf{x} = \mathbf{0}$ hanya memiliki solusi trivial jika dan hanya jika $0$ bukan merupakan nilai eigen dari $A$.