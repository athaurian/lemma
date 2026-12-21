---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q90"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 33
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q90.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

T1. If $\mathbf{a}$ is a nonzero vector in $R^n$, then $\mathbf{a}\mathbf{a}^T$ is called the outer product of $\mathbf{a}$ with itself, the subspace $\mathbf{a}^{\perp}$ is called the hyperplane in $R^n$ orthogonal to $\mathbf{a}$, and the $n \times n$ orthogonal matrix
$$H_{\mathbf{a}^{\perp}} = I - \frac{2}{\mathbf{a}^T\mathbf{a}}\mathbf{a}\mathbf{a}^T$$
is called the Householder matrix or the Householder reflection about $\mathbf{a}^{\perp}$, named in honor of the American mathematician Alston S. Householder (1904-1993). In $R^2$ the matrix $H_{\mathbf{a}^{\perp}}$ represents a reflection about the line through the origin that is orthogonal to $\mathbf{a}$, and in $R^3$ it represents a reflection about the plane through the origin that is orthogonal to $\mathbf{a}$. In higher dimensions we can view $H_{\mathbf{a}^{\perp}}$ as a "reflection" about the hyperplane $\mathbf{a}^{\perp}$. Householder reflections are important in large-scale implementations of numerical algorithms, particularly $QR$-decompositions, because they can be used to transform a given vector into a vector with specified zero components while leaving the other components unchanged. This is a consequence of the following theorem [see Contemporary Linear Algebra, by Howard Anton and Robert C. Busby (Hoboken, NJ: John Wiley & Sons, 2003, p. 422)].

Theorem. If $\mathbf{v}$ and $\mathbf{w}$ are distinct vectors in $R^n$ with the same norm, then the Householder reflection about the hyperplane $(\mathbf{v}-\mathbf{w})^{\perp}$ maps $\mathbf{v}$ into $\mathbf{w}$ and conversely.

(a) Find a Householder reflection that maps the vector $\mathbf{v} = (4, 2, 4)$ into a vector $\mathbf{w}$ that has zeros as its second and third components. Find $\mathbf{w}$.

(b) Find a Householder reflection that maps the vector $\mathbf{v} = (3, 4, 2, 4)$ into the vector whose last two entries are zero, while leaving the first entry unchanged. Find $\mathbf{w}$.

## Hint

Take $\mathbf{w}$ to be the vector of the same norm as $\mathbf{v}$ with the required zeros, then use $\mathbf{a} = \mathbf{v} - \mathbf{w}$ in $H = I - \frac{2}{\mathbf{a}^T\mathbf{a}}\mathbf{a}\mathbf{a}^T$.

## Solution

(a) $\|\mathbf{v}\| = \sqrt{16+4+16} = 6$, so take $\mathbf{w} = (6, 0, 0)$. Then $\mathbf{a} = \mathbf{v} - \mathbf{w} = (-2, 2, 4)$, $\mathbf{a}^T\mathbf{a} = 24$, and
$$H = I - \frac{2}{24}\mathbf{a}\mathbf{a}^T = \begin{bmatrix} \frac{2}{3} & \frac{1}{3} & \frac{2}{3} \\ \frac{1}{3} & \frac{2}{3} & -\frac{2}{3} \\ \frac{2}{3} & -\frac{2}{3} & -\frac{1}{3} \end{bmatrix}.$$
Indeed $H\mathbf{v} = (6, 0, 0) = \mathbf{w}$.

(b) $\|\mathbf{v}\| = \sqrt{9+16+4+16} = \sqrt{45}$, and the first entry stays $3$, so $\mathbf{w} = (3, 6, 0, 0)$ (taking the positive square root). Then $\mathbf{a} = \mathbf{v} - \mathbf{w} = (0, -2, 2, 4)$, $\mathbf{a}^T\mathbf{a} = 24$, and
$$H = I - \frac{2}{24}\mathbf{a}\mathbf{a}^T = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & \frac{2}{3} & \frac{1}{3} & \frac{2}{3} \\ 0 & \frac{1}{3} & \frac{2}{3} & -\frac{2}{3} \\ 0 & \frac{2}{3} & -\frac{2}{3} & -\frac{1}{3} \end{bmatrix}.$$
Indeed $H\mathbf{v} = (3, 6, 0, 0) = \mathbf{w}$.
