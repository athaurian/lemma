---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q185"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 185
question_label: "5.3 Exercise 34"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 337 / book p. 323)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

It follows from Theorem 5.3.7 that the eigenvalues of the rotation matrix

$$R_{\phi} = \begin{bmatrix} \cos\phi & -\sin\phi \\ \sin\phi & \cos\phi \end{bmatrix}$$

are $\lambda = \cos\phi \pm i\sin\phi$. Prove that if $\mathbf{x}$ is an eigenvector corresponding to either eigenvalue, then $\operatorname{Re}(\mathbf{x})$ and $\operatorname{Im}(\mathbf{x})$ are orthogonal and have the same length. [Note: This implies that $P = [\operatorname{Re}(\mathbf{x})\ |\ \operatorname{Im}(\mathbf{x})]$ is a real scalar multiple of an orthogonal matrix.]

## Hint

Solve $(R_{\phi} - \lambda I)\mathbf{x} = \mathbf{0}$ explicitly for each eigenvalue, write $\mathbf{x} = \mathbf{p} + i\mathbf{q}$, and compare $\mathbf{p}$ and $\mathbf{q}$.

## Solution

Assume first that $\sin\phi \neq 0$, and take $\lambda = \cos\phi + i\sin\phi$. Then

$$R_{\phi} - \lambda I = \begin{bmatrix} -i\sin\phi & -\sin\phi \\ \sin\phi & -i\sin\phi \end{bmatrix}.$$

The equations are $-i\sin\phi\, x_1 - \sin\phi\, x_2 = 0$ and $\sin\phi\, x_1 - i\sin\phi\, x_2 = 0$. For $\sin\phi \neq 0$ both reduce to $x_2 = -ix_1$. Writing $x_1 = p + iq$ with $p, q$ real,

$$\mathbf{x} = (p + iq,\ -i(p + iq)) = (p + iq,\ q - ip),$$

so

$$\operatorname{Re}(\mathbf{x}) = (p, q), \qquad \operatorname{Im}(\mathbf{x}) = (q, -p).$$

Then the real dot product is $\operatorname{Re}(\mathbf{x})\cdot\operatorname{Im}(\mathbf{x}) = pq - qp = 0$, and both vectors have length $\sqrt{p^2 + q^2}$.

For $\lambda = \cos\phi - i\sin\phi$ the equations become $i\sin\phi\, x_1 - \sin\phi\, x_2 = 0$ and $\sin\phi\, x_1 + i\sin\phi\, x_2 = 0$, so $x_2 = ix_1$. With $x_1 = p + iq$,

$$\mathbf{x} = (p + iq,\ -q + ip),$$

so $\operatorname{Re}(\mathbf{x}) = (p, -q)$ and $\operatorname{Im}(\mathbf{x}) = (q, p)$. Again the real dot product is $pq - qp = 0$ and both vectors have length $\sqrt{p^2 + q^2}$.

If $\sin\phi = 0$, the eigenvalues are real, an eigenvector $\mathbf{x}$ is real, and $\operatorname{Im}(\mathbf{x}) = \mathbf{0}$ is trivially orthogonal to $\operatorname{Re}(\mathbf{x})$. In the nonreal case the two vectors are orthogonal and of equal length, so $P = [\operatorname{Re}(\mathbf{x})\ |\ \operatorname{Im}(\mathbf{x})]$ has orthogonal columns of equal length, that is, it is a real scalar multiple of an orthogonal matrix.
