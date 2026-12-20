---
id: "alin-uas-2020-q04"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Aljabar Linear (2020/2021)"
paper_slug: "alin-uas-2020"
question_number: 4
question_label: "4"
points: 10
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Esai_UAS_Alin_Gsl_2020-2021.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No official rubric exists for this exam, so the explanation is self-derived."
  - "Handwritten answer scripts in both source PDFs also address this problem, but they are student work, not an official rubric."
---

## Problem

Jelaskan kaitan antara Ruang Null, Kernel, dan Ruang Eigen.

## Hint

Start from a linear map $T$ with standard matrix $A$. The kernel of $T$ is the set of vectors sent to $\mathbf{0}$, which is exactly the null space of $A$, and an eigenspace is the null space of $A - \lambda I$.

## Solution

Let $T: \mathbb{R}^n \to \mathbb{R}^m$ be a linear transformation with standard matrix $A$, and let $A$ be $n \times n$ when discussing eigenvalues.

**Null space and kernel are the same object.** The kernel of $T$ is

$$\ker(T) = \{\mathbf{x} \in \mathbb{R}^n : T(\mathbf{x}) = \mathbf{0}\} = \{\mathbf{x} \in \mathbb{R}^n : A\mathbf{x} = \mathbf{0}\},$$

and the last set is precisely the null space of $A$, $\operatorname{Null}(A)$. So $\ker(T) = \operatorname{Null}(A)$. They are two descriptions of one subspace, one through the map and one through its matrix, and the nullity of $A$ is the dimension of this subspace: $\operatorname{nullity}(A) = \dim(\ker T) = n - \operatorname{rank}(A)$.

**Every eigenspace is a null space.** For an eigenvalue $\lambda$ of $A$, the eigenspace is

$$E_\lambda = \{\mathbf{x} : A\mathbf{x} = \lambda\mathbf{x}\} = \{\mathbf{x} : (A - \lambda I)\mathbf{x} = \mathbf{0}\} = \operatorname{Null}(A - \lambda I).$$

Equivalently, $E_\lambda = \ker(T - \lambda I)$, the kernel of the linear map $\mathbf{x} \mapsto (A - \lambda I)\mathbf{x}$. Each eigenspace is therefore a kernel, hence a subspace of $\mathbb{R}^n$, and $E_\lambda \neq \{\mathbf{0}\}$ exactly when $\lambda$ is an eigenvalue.

**The special case $\lambda = 0$.** $\lambda = 0$ is an eigenvalue exactly when $A$ is singular, and then

$$E_0 = \operatorname{Null}(A) = \ker(T).$$

So the null space (kernel) is the eigenspace belonging to the eigenvalue $0$; when $0$ is not an eigenvalue, $\operatorname{Null}(A) = \{\mathbf{0}\}$. Distinct eigenspaces intersect only at $\mathbf{0}$, and the dimensions of the eigenspaces for distinct eigenvalues sum to at most $n$; $A$ is diagonalizable exactly when the eigenvectors fill a basis, i.e. when the eigenspaces span $\mathbb{R}^n$.
