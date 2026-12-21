---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q171"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 37
question_label: "TF"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 339 / book p. 325)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)–(f) determine whether the statement is true or false, and justify your answer.

(a) There is a real $5 \times 5$ matrix with no real eigenvalues.

(b) The eigenvalues of a $2 \times 2$ complex matrix are the solutions of the equation $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$.

(c) A $2 \times 2$ matrix $A$ with real entries has two distinct eigenvalues if and only if $\operatorname{tr}(A)^2 = 4\det(A)$.

(d) If $\lambda$ is a complex eigenvalue of a real matrix $A$ with a corresponding complex eigenvector $\mathbf{v}$, then $\overline{\lambda}$ is a complex eigenvalue of $A$ and $\overline{\mathbf{v}}$ is a complex eigenvector of $A$ corresponding to $\overline{\lambda}$.

(e) Every eigenvalue of a complex symmetric matrix is real.

(f) If a $2 \times 2$ real matrix $A$ has complex eigenvalues and $\mathbf{x}_0$ is a vector in $R^2$, then the vectors $\mathbf{x}_0$, $A\mathbf{x}_0$, $A^2\mathbf{x}_0$, $\ldots$, $A^n\mathbf{x}_0$, $\ldots$ lie on an ellipse.

## Hint

Test each statement against the theorems of this section (5.3.4, 5.3.5, and 5.3.6) and against a small counterexample when it looks too strong.

## Solution

(a) False. The characteristic polynomial of a real $5 \times 5$ matrix has degree 5 with real coefficients, so it has at least one real root (a polynomial of odd degree with real coefficients changes sign). Hence there is at least one real eigenvalue.

(b) True. For a $2 \times 2$ matrix $A$,

$$\det(\lambda I - A) = \lambda^2 - \operatorname{tr}(A)\lambda + \det(A),$$

and the eigenvalues are exactly the roots of the characteristic equation $\det(\lambda I - A) = 0$. This algebraic identity holds whether the entries of $A$ are real or complex.

(c) False. A $2 \times 2$ real matrix has two distinct eigenvalues exactly when the discriminant $\operatorname{tr}(A)^2 - 4\det(A)$ is nonzero, not equal to zero. When $\operatorname{tr}(A)^2 = 4\det(A)$ there is a repeated eigenvalue, as for $A = I$, whose only eigenvalue is 1.

(d) True. This is Theorem 5.3.4: if $\lambda$ is an eigenvalue of a real matrix $A$ with eigenvector $\mathbf{v}$, then $\overline{\lambda}$ is also an eigenvalue and $\overline{\mathbf{v}}$ is a corresponding eigenvector.

(e) False. A complex symmetric matrix need not have real eigenvalues. For example, $A = \begin{bmatrix} 0 & i \\ i & 0 \end{bmatrix}$ is symmetric, but $\det(\lambda I - A) = \lambda^2 + 1$, so its eigenvalues are $\pm i$. (Theorem 5.3.6 guarantees real eigenvalues for real symmetric matrices only.)

(f) False. The power sequence spirals instead of staying on an ellipse when $|\lambda| \ne 1$. For example, $A = \begin{bmatrix} 0 & -2 \\ 2 & 0 \end{bmatrix}$ has eigenvalues $\pm 2i$, and with $\mathbf{x}_0 = (1, 0)$ the sequence is $(1, 0)$, $(0, 2)$, $(-4, 0)$, $(0, -8)$, $\ldots$, whose distances from the origin $1, 2, 4, 8, \ldots$ are unbounded, so the points cannot lie on an ellipse.
