---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 81
question_label: "7.1 Technology Exercise T1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q81.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

T1. If $\mathbf{a}$ is a nonzero vector in $\mathbb{R}^n$, then $\mathbf{a}\mathbf{a}^T$ is called the outer product of $\mathbf{a}$ with itself, the subspace $\mathbf{a}^\perp$ is called the hyperplane in $\mathbb{R}^n$ orthogonal to $\mathbf{a}$, and the $n \times n$ orthogonal matrix
$$H_{\mathbf{a}^\perp} = I - \frac{2}{\mathbf{a}^T\mathbf{a}}\mathbf{a}\mathbf{a}^T$$
is called the Householder matrix or the Householder reflection about $\mathbf{a}^\perp$, named in honor of the American mathematician Alston S. Householder (1904–1993). In $\mathbb{R}^2$ the matrix $H_{\mathbf{a}^\perp}$ represents a reflection about the line through the origin that is orthogonal to $\mathbf{a}$, and in $\mathbb{R}^3$ it represents a reflection about the plane through the origin that is orthogonal to $\mathbf{a}$. In higher dimensions we can view $H_{\mathbf{a}^\perp}$ as a "reflection" about the hyperplane $\mathbf{a}^\perp$. Householder reflections are important in large-scale implementations of numerical algorithms, because they can be used to transform a given vector into a vector with specified zero components while leaving the other components unchanged. This is a consequence of the following theorem [see Contemporary Linear Algebra, by Howard Anton and Robert C. Busby (Hoboken, NJ: John Wiley & Sons, 2003, p. 422)].

Theorem

If $\mathbf{v}$ and $\mathbf{w}$ are distinct vectors in $\mathbb{R}^n$ with the same norm, then the Householder reflection about the hyperplane $(\mathbf{v} - \mathbf{w})^\perp$ maps $\mathbf{v}$ into $\mathbf{w}$ and conversely.

a. Find a Householder reflection that maps $\mathbf{v} = (4, 2, 4)$ into a vector $\mathbf{w}$ that has zeros as its second and third components. Find $\mathbf{w}$.

b. Find a Householder reflection that maps $\mathbf{v} = (3, 4, 2, 4)$ into the vector whose last two entries are zero, while leaving the first entry unchanged. Find $\mathbf{w}$.

## Hint

Take $\mathbf{a} = \mathbf{v} - \mathbf{w}$ with $\|\mathbf{w}\| = \|\mathbf{v}\|$, then form $H = I - 2\mathbf{a}\mathbf{a}^T/(\mathbf{a}^T\mathbf{a})$. The required zero entries of $\mathbf{w}$ and the norm condition determine $\mathbf{w}$ up to a sign.

## Solution

**a.** We need $\mathbf{w} = (w_1, 0, 0)$ with $\|\mathbf{w}\| = \|\mathbf{v}\| = \sqrt{16+4+16} = 6$, so $\mathbf{w} = (\pm 6, 0, 0)$. Choose $\mathbf{w} = (6, 0, 0)$. Then $\mathbf{a} = \mathbf{v} - \mathbf{w} = (-2, 2, 4)$, $\mathbf{a}^T\mathbf{a} = 24$, and
$$H = I - \frac{2}{24}\begin{bmatrix} -2 \\ 2 \\ 4 \end{bmatrix}\begin{bmatrix} -2 & 2 & 4 \end{bmatrix} = \begin{bmatrix} 2/3 & 1/3 & 2/3 \\ 1/3 & 2/3 & -2/3 \\ 2/3 & -2/3 & -1/3 \end{bmatrix}.$$
Then $H\mathbf{v} = (6, 0, 0) = \mathbf{w}$. The choice $\mathbf{w} = (-6, 0, 0)$ gives a different Householder reflection.

**b.** We need $\mathbf{w} = (3, w_2, 0, 0)$ with $\|\mathbf{w}\| = \|\mathbf{v}\| = \sqrt{9+16+4+16} = \sqrt{45}$, so $w_2 = \pm 6$. Choose $\mathbf{w} = (3, 6, 0, 0)$. Then $\mathbf{a} = \mathbf{v} - \mathbf{w} = (0, -2, 2, 4)$, $\mathbf{a}^T\mathbf{a} = 24$, and
$$H = I - \frac{2}{24}\begin{bmatrix} 0 \\ -2 \\ 2 \\ 4 \end{bmatrix}\begin{bmatrix} 0 & -2 & 2 & 4 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 2/3 & 1/3 & 2/3 \\ 0 & 1/3 & 2/3 & -2/3 \\ 0 & 2/3 & -2/3 & -1/3 \end{bmatrix}.$$
Then $H\mathbf{v} = (3, 6, 0, 0) = \mathbf{w}$. The choice $\mathbf{w} = (3, -6, 0, 0)$ gives the other reflection.
