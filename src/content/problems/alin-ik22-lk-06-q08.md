---
id: "alin-ik22-lk-06-q08"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 8
language: "id"
question_label: "8"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

a. Diberikan matriks $A$ dan nilai eigen $k$. Definisikan multiplisitas geometri dan aljabar untuk nilai eigen $k$.
b. Jelaskan mengapa multiplisitas geometri nilai eigen minimal 1.
c. Jelaskan berapa maksimum multiplisitas geometri nilai eigen?

## Hint

One multiplicity counts roots of the characteristic polynomial, the other counts a dimension of a null space. Relate both to the eigenspace $E_k$.

## Solution

a. Let $k$ be an eigenvalue of the $n \times n$ matrix $A$.

- The algebraic multiplicity of $k$ is the multiplicity of $k$ as a root of the characteristic polynomial $p(\lambda) = \det(\lambda I - A)$.
- The geometric multiplicity of $k$ is $\dim E_k$, where $E_k = \operatorname{null}(A - kI)$ is the eigenspace. It is the maximum number of linearly independent eigenvectors associated with $k$.

b. Since $k$ is an eigenvalue, there is a nonzero vector $x$ with $Ax = kx$, that is $x \in E_k$ and $x \neq 0$. Hence $E_k \neq \{0\}$ and $\dim E_k \ge 1$.

c. For every eigenvalue $k$,

$$1 \le \operatorname{gm}(k) \le \operatorname{am}(k) \le n.$$

So the maximum geometric multiplicity of $k$ is its algebraic multiplicity $\operatorname{am}(k)$, attained exactly when there are $\operatorname{am}(k)$ independent eigenvectors for $k$. Over all eigenvalues the largest possible geometric multiplicity is $n$, for example $A = I_n$ with $k = 1$.
