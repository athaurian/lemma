---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q188"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 188
question_label: "5.3 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 337 / book p. 323)"
rubric_files: []
has_diagram: false
has_illegible: false
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: ["false", "true", "false", "true", "false", "false"]
---

## Problem

In parts (a)–(f) determine whether the statement is true or false, and justify your answer.

a. There is a real $5 \times 5$ matrix with no real eigenvalues.

b. The eigenvalues of a $2 \times 2$ complex matrix are the solutions of the equation $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$.

c. A $2 \times 2$ matrix $A$ with real entries has two distinct eigenvalues if and only if $\operatorname{tr}(A)^2 \neq 4\det(A)$.

d. If $\lambda$ is a complex eigenvalue of a real matrix $A$ with a corresponding complex eigenvector $\mathbf{v}$, then $\bar\lambda$ is a complex eigenvalue of $A$ and $\overline{\mathbf{v}}$ is a complex eigenvector of $A$ corresponding to $\bar\lambda$.

e. Every eigenvalue of a complex symmetric matrix is real.

f. If a $2 \times 2$ real matrix $A$ has complex eigenvalues and $\mathbf{x}_0$ is a vector in $\mathbb{R}^2$, then the vectors $\mathbf{x}_0, A\mathbf{x}_0, A^2\mathbf{x}_0, \ldots, A^n\mathbf{x}_0, \ldots$ lie on an ellipse.

## Hint

Recall that the characteristic polynomial of a $2 \times 2$ matrix is $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A)$, that nonreal eigenvalues of real matrices occur in conjugate pairs, and that a real matrix of odd order has a real eigenvalue.

## Solution

a. False. A real $5 \times 5$ matrix has a real characteristic polynomial of odd degree $5$, and every real polynomial of odd degree has at least one real root. That root is a real eigenvalue.

b. True. For any $2 \times 2$ matrix, $\det(\lambda I - A) = \lambda^2 - \operatorname{tr}(A)\lambda + \det(A)$, and the eigenvalues are exactly the roots of this polynomial. The identity holds over the complex numbers as well.

c. False. The discriminant $\operatorname{tr}(A)^2 - 4\det(A)$ decides the nature of the eigenvalues. When it is negative the eigenvalues are distinct complex conjugates, as for $A = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, which has $\operatorname{tr}(A)^2 - 4\det(A) = -4 \neq 0$ and eigenvalues $\pm i$. The condition $\operatorname{tr}(A)^2 > 4\det(A)$ is what guarantees two distinct real eigenvalues.

d. True. Since $A$ is real, conjugating $A\mathbf{v} = \lambda\mathbf{v}$ gives $A\overline{\mathbf{v}} = \bar\lambda\,\overline{\mathbf{v}}$, and $\overline{\mathbf{v}} \neq \mathbf{0}$ because $\mathbf{v} \neq \mathbf{0}$.

e. False. A complex symmetric matrix need not be Hermitian. For example, $A = \begin{bmatrix} 0 & i \\ i & 0 \end{bmatrix}$ is symmetric and has eigenvalues $\pm i$, which are not real.

f. False. If the complex eigenvalues are $\lambda = r(\cos\theta \pm i\sin\theta)$, then iterating the matrix multiplies lengths by $r$ each time, so $\|A^n\mathbf{x}_0\| = r^n\|\mathbf{x}_0\|$. When $r \neq 1$ these lengths grow or shrink geometrically and the points lie on a spiral, not on an ellipse. For example, $A = \begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix}$ has eigenvalues $1 \pm 2i$, and the orbit of $(1, 0)$ is $(1, 0)$, $(1, 2)$, $(-3, 4)$, $(-11, -2)$, which spirals outward. The points lie on an ellipse only when $r = 1$.
