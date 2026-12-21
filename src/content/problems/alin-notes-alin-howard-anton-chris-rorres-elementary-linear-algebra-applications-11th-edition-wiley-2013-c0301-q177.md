---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q177"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 344 / book p. 330)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 5"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q176"
has_diagram: false
---

## Problem

Show that if $A$ is diagonalizable and
$$\mathbf{y} = \begin{bmatrix} y_1 \\ y_2 \\ \vdots \\ y_n \end{bmatrix}$$
is a solution of the system $\mathbf{y}' = A\mathbf{y}$, then each $y_i$ is a linear combination of $e^{\lambda_1 x}, e^{\lambda_2 x}, \ldots, e^{\lambda_n x}$, where $\lambda_1, \lambda_2, \ldots, \lambda_n$ are the eigenvalues of $A$.

## Hint

Change variables with the diagonalizing matrix $P$: setting $\mathbf{u} = P^{-1}\mathbf{y}$ turns the system into the diagonal system $\mathbf{u}' = D\mathbf{u}$, whose components are scalar equations $u_i' = \lambda_i u_i$.

## Solution

Because $A$ is diagonalizable, there is an invertible matrix $P$ such that
$$P^{-1}AP = D = \mathrm{diag}(\lambda_1, \lambda_2, \ldots, \lambda_n),$$
where $\lambda_1, \ldots, \lambda_n$ are the eigenvalues of $A$. The columns $\mathbf{p}_i$ of $P$ are corresponding eigenvectors, since $AP = PD$ means $A\mathbf{p}_i = \lambda_i\mathbf{p}_i$.

Let $\mathbf{y}$ be a solution of $\mathbf{y}' = A\mathbf{y}$ and set
$$\mathbf{u} = P^{-1}\mathbf{y}.$$
Because $P$ is constant,
$$\mathbf{u}' = (P^{-1}\mathbf{y})' = P^{-1}\mathbf{y}' = P^{-1}A\mathbf{y} = P^{-1}AP\,P^{-1}\mathbf{y} = D\mathbf{u}.$$
In components this reads
$$u_i' = \lambda_i u_i, \qquad i = 1, 2, \ldots, n.$$
By Exercise 5, each of these scalar equations has the general solution
$$u_i = c_i e^{\lambda_i x}$$
with $c_i$ constant. Therefore
$$\mathbf{y} = P\mathbf{u} = \sum_{i=1}^{n} c_i e^{\lambda_i x}\mathbf{p}_i,$$
and in components
$$y_j = \sum_{i=1}^{n} c_i (\mathbf{p}_i)_j\, e^{\lambda_i x},$$
where $(\mathbf{p}_i)_j$ is the $j$-th entry of the eigenvector $\mathbf{p}_i$. Each $y_j$ is thus a linear combination of $e^{\lambda_1 x}, e^{\lambda_2 x}, \ldots, e^{\lambda_n x}$ with constant coefficients.