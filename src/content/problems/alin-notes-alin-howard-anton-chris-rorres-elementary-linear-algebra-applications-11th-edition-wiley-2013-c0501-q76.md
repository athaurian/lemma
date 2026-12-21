---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q76"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 523 / book p. 509)"
rubric_files: []
has_diagram: false
---

## Problem

Consider matrices
$$A = \begin{bmatrix} -1 & 0 \\ 0 & 0 \end{bmatrix} \quad \text{and} \quad \mathbf{x}_0 = \begin{bmatrix} a \\ b \end{bmatrix}$$
where $\mathbf{x}_0$ is a unit vector and $a \neq 0$. Show that even though the matrix $A$ is symmetric and has a dominant eigenvalue, the power sequence (1) in Theorem 9.2.1 does not converge. This shows that the requirement in that theorem that the dominant eigenvalue be positive is essential.

## Hint

Compute the normalized iterates explicitly. The dominant eigenvalue is $-1$.

## Solution

The matrix $A$ is symmetric with eigenvalues $-1$ and $0$, so $-1$ is the dominant eigenvalue, and it is negative.

Let $\mathbf{x}_0 = (a, b)$ with $a^2 + b^2 = 1$ and $a \neq 0$. Then
$$A\mathbf{x}_0 = \begin{bmatrix} -a \\ 0 \end{bmatrix}, \qquad \lVert A\mathbf{x}_0 \rVert = |a|,$$
so
$$\mathbf{x}_1 = \frac{A\mathbf{x}_0}{\lVert A\mathbf{x}_0 \rVert} = \begin{bmatrix} -a/|a| \\ 0 \end{bmatrix} = \begin{bmatrix} -\operatorname{sgn}(a) \\ 0 \end{bmatrix}.$$
Next,
$$A\mathbf{x}_1 = \begin{bmatrix} \operatorname{sgn}(a) \\ 0 \end{bmatrix}, \qquad \mathbf{x}_2 = \begin{bmatrix} \operatorname{sgn}(a) \\ 0 \end{bmatrix},$$
and then $A\mathbf{x}_2 = (-\operatorname{sgn}(a), 0)$, so $\mathbf{x}_3 = (-\operatorname{sgn}(a), 0) = \mathbf{x}_1$.

The sequence alternates forever between $(\operatorname{sgn}(a), 0)$ and $(-\operatorname{sgn}(a), 0)$, so it does not converge. The cause is that the dominant eigenvalue is negative: multiplication by $A$ keeps flipping the sign of the leading component, so the normalized iterates cannot settle. If the dominant eigenvalue were positive, the sign flip would disappear.
