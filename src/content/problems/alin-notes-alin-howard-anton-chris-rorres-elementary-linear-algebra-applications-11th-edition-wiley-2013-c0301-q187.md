---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q187"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 345 / book p. 331)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 12"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q183"
has_diagram: false
---

## Problem

Prove the theorem in Exercise 12 by tracing through the four-step procedure preceding Example 2 with
$$D = \begin{bmatrix} \lambda_1 & 0 & \cdots & 0 \\ 0 & \lambda_2 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & \lambda_n \end{bmatrix} \qquad \text{and} \qquad P = [\mathbf{x}_1 | \mathbf{x}_2 | \cdots | \mathbf{x}_n].$$

## Hint

Write out the four steps: find $P$ that diagonalizes $A$, substitute $\mathbf{y} = P\mathbf{u}$ to get $\mathbf{u}' = D\mathbf{u}$, solve the diagonal system, and transform back with $\mathbf{y} = P\mathbf{u}$.

## Solution

The four-step procedure is: (1) find a matrix $P$ that diagonalizes $A$, (2) substitute $\mathbf{y} = P\mathbf{u}$ to obtain the diagonal system $\mathbf{u}' = D\mathbf{u}$, (3) solve that system, (4) recover $\mathbf{y} = P\mathbf{u}$.

Since $A$ is diagonalizable, choose $P = [\mathbf{x}_1 | \mathbf{x}_2 | \cdots | \mathbf{x}_n]$ invertible with
$$P^{-1}AP = D = \mathrm{diag}(\lambda_1, \lambda_2, \ldots, \lambda_n).$$
Equivalently $AP = PD$. Comparing the $i$-th columns of both sides gives
$$A\mathbf{x}_i = \lambda_i\mathbf{x}_i,$$
so each column $\mathbf{x}_i$ of $P$ is an eigenvector of $A$ corresponding to $\lambda_i$. This completes step 1.

Step 2: put $\mathbf{y} = P\mathbf{u}$. Since $P$ is constant, $\mathbf{y}' = P\mathbf{u}'$, while $A\mathbf{y} = AP\mathbf{u} = PD\mathbf{u}$. The system $\mathbf{y}' = A\mathbf{y}$ becomes
$$P\mathbf{u}' = PD\mathbf{u},$$
and multiplying by $P^{-1}$ gives
$$\mathbf{u}' = D\mathbf{u}.$$

Step 3: the system $\mathbf{u}' = D\mathbf{u}$ is diagonal, so it is the $n$ independent scalar equations
$$u_i' = \lambda_i u_i, \qquad i = 1, 2, \ldots, n.$$
Each has the solution $u_i = c_i e^{\lambda_i x}$ with $c_i$ constant, so
$$\mathbf{u} = \begin{bmatrix} c_1 e^{\lambda_1 x} \\ c_2 e^{\lambda_2 x} \\ \vdots \\ c_n e^{\lambda_n x} \end{bmatrix}.$$

Step 4: multiplying by $P$,
$$\mathbf{y} = P\mathbf{u} = c_1 e^{\lambda_1 x}\mathbf{x}_1 + c_2 e^{\lambda_2 x}\mathbf{x}_2 + \cdots + c_n e^{\lambda_n x}\mathbf{x}_n.$$
Conversely, every vector of this form is a solution, because
$$\mathbf{y}' = \sum_{i=1}^{n} c_i\lambda_i e^{\lambda_i x}\mathbf{x}_i = \sum_{i=1}^{n} c_i e^{\lambda_i x}A\mathbf{x}_i = A\mathbf{y}.$$
The $n$ eigenvectors are linearly independent, so the $n$ constants $c_i$ cover every initial condition. This proves the theorem.