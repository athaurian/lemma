---
id: "alin-uas-2020-q03"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Aljabar Linear (2020/2021)"
paper_slug: "alin-uas-2020"
question_number: 3
question_label: "3"
points: 10
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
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
  - "No official rubric exists for this exam, so the proof is self-derived."
  - "Handwritten answer scripts in both source PDFs also address this problem, but they are student work, not an official rubric."
---

## Problem

Tunjukkan bahwa:

$A_{n \times n}$ dapat didiagonalkan jika dan hanya jika terdapat basis $\mathbb{R}^n$ terdiri atas vektor-vektor eigen dari $A$.

## Hint

Use the definition $P^{-1}AP = D$ with $D$ diagonal and compare the columns of $AP$ and $PD$. The columns of the invertible matrix $P$ are exactly the eigenvectors, and invertibility is what makes them a basis.

## Solution

Recall that $A_{n \times n}$ is diagonalizable when there is an invertible matrix $P$ such that $P^{-1}AP = D$, where $D$ is diagonal.

**(⇒)** Assume $A$ is diagonalizable, so $P^{-1}AP = D = \operatorname{diag}(\lambda_1, \ldots, \lambda_n)$ for some invertible $P$. Multiplying by $P$ on the left gives $AP = PD$. Write $P = \begin{bmatrix} \mathbf{p}_1 & \cdots & \mathbf{p}_n \end{bmatrix}$. Then

$$AP = \begin{bmatrix} A\mathbf{p}_1 & \cdots & A\mathbf{p}_n \end{bmatrix}, \qquad PD = \begin{bmatrix} \lambda_1\mathbf{p}_1 & \cdots & \lambda_n\mathbf{p}_n \end{bmatrix}.$$

Comparing columns gives $A\mathbf{p}_i = \lambda_i\mathbf{p}_i$ for each $i$. Each $\mathbf{p}_i$ is nonzero (it is a column of an invertible matrix) and is an eigenvector of $A$. Since $P$ is invertible, its $n$ columns are linearly independent, so $\{\mathbf{p}_1, \ldots, \mathbf{p}_n\}$ is a basis of $\mathbb{R}^n$ consisting of eigenvectors.

**(⇐)** Assume $\mathbb{R}^n$ has a basis $\{\mathbf{v}_1, \ldots, \mathbf{v}_n\}$ of eigenvectors of $A$, with $A\mathbf{v}_i = \lambda_i\mathbf{v}_i$. Let $P = \begin{bmatrix} \mathbf{v}_1 & \cdots & \mathbf{v}_n \end{bmatrix}$. Because the columns form a basis, $P$ is invertible. Then

$$AP = \begin{bmatrix} A\mathbf{v}_1 & \cdots & A\mathbf{v}_n \end{bmatrix} = \begin{bmatrix} \lambda_1\mathbf{v}_1 & \cdots & \lambda_n\mathbf{v}_n \end{bmatrix} = PD,$$

where $D = \operatorname{diag}(\lambda_1, \ldots, \lambda_n)$. Multiplying by $P^{-1}$ gives $P^{-1}AP = D$, so $A$ is diagonalizable.

Both directions hold, hence $A$ is diagonalizable if and only if $\mathbb{R}^n$ has a basis consisting of eigenvectors of $A$.
