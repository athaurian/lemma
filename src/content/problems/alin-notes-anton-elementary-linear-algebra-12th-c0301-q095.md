---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q095"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 95
question_label: "5.1 Exercise 30"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ be the matrix in Exercise 29. Show that if $b \neq 0$, then

$$\mathbf{x}_{1} = \begin{bmatrix} -b \\ a - \lambda_{1} \end{bmatrix} \quad \text{and} \quad \mathbf{x}_{2} = \begin{bmatrix} -b \\ a - \lambda_{2} \end{bmatrix}$$

are eigenvectors of $A$ that correspond, respectively, to the eigenvalues

$$\lambda_{1} = \frac{1}{2}\left[(a + d) + \sqrt{(a - d)^{2} + 4bc}\right]$$

and

$$\lambda_{2} = \frac{1}{2}\left[(a + d) - \sqrt{(a - d)^{2} + 4bc}\right].$$

## Hint

Show that $(A - \lambda_{1}I)\mathbf{x}_{1} = \mathbf{0}$ by direct multiplication, and use the characteristic equation for $\lambda_{1}$.

## Solution

Let $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ and let $\lambda$ be either $\lambda_{1}$ or $\lambda_{2}$. Since $\lambda$ is a root of the characteristic equation (Exercise 29),

$$\lambda^{2} - (a + d)\lambda + (ad - bc) = 0.$$

Consider $\mathbf{x} = \begin{bmatrix} -b \\ a - \lambda \end{bmatrix}$. Then

$$(A - \lambda I)\mathbf{x} = \begin{bmatrix} a - \lambda & b \\ c & d - \lambda \end{bmatrix}\begin{bmatrix} -b \\ a - \lambda \end{bmatrix} = \begin{bmatrix} -(a - \lambda)b + b(a - \lambda) \\ -bc + (d - \lambda)(a - \lambda) \end{bmatrix}.$$

The first component is $0$. For the second component,

$$(d - \lambda)(a - \lambda) - bc = \lambda^{2} - (a + d)\lambda + (ad - bc),$$

which is $0$ by the characteristic equation. Hence $(A - \lambda I)\mathbf{x} = \mathbf{0}$, that is, $A\mathbf{x} = \lambda\mathbf{x}$.

Since $b \neq 0$, the first component $-b$ is nonzero, so $\mathbf{x} \neq \mathbf{0}$. Thus $\mathbf{x}_{1}$ is an eigenvector for $\lambda_{1}$ and $\mathbf{x}_{2}$ is an eigenvector for $\lambda_{2}$.
