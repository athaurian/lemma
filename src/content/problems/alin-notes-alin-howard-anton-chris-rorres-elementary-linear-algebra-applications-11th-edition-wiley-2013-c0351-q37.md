---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 357 / book p. 343)"
rubric_files: []
has_diagram: false
---

## Problem

Find the eigenvalues of the matrix
$$A = \begin{bmatrix} c_1 & c_2 & \cdots & c_n \\ c_1 & c_2 & \cdots & c_n \\ \vdots & \vdots & & \vdots \\ c_1 & c_2 & \cdots & c_n \end{bmatrix}.$$

## Hint

Every row is the same vector $\mathbf{r}$, so $A\mathbf{v} = (\mathbf{r} \cdot \mathbf{v})\mathbf{1}$. The null space is large, and $\mathbf{1}$ itself is an eigenvector.

## Solution

Let $\mathbf{r} = \begin{bmatrix} c_1 & \cdots & c_n \end{bmatrix}$, so that every row of $A$ equals $\mathbf{r}$, and let $\mathbf{1} = \begin{bmatrix} 1 & \cdots & 1 \end{bmatrix}^T$. For every $\mathbf{v}$,
$$A\mathbf{v} = (\mathbf{r} \cdot \mathbf{v})\mathbf{1}.$$

First, $A\mathbf{v} = \mathbf{0}$ whenever $\mathbf{r} \cdot \mathbf{v} = 0$. If $\mathbf{r} \ne \mathbf{0}$, this is a single linear equation in $n$ unknowns, so its solution space has dimension $n - 1$. Hence $0$ is an eigenvalue of geometric multiplicity $n - 1$.

Second, $A\mathbf{1} = (\mathbf{r} \cdot \mathbf{1})\mathbf{1} = (c_1 + \cdots + c_n)\mathbf{1}$, so $s = c_1 + \cdots + c_n$ is an eigenvalue with eigenvector $\mathbf{1}$.

These account for all eigenvalues: the eigenvalues of $A$, counted with algebraic multiplicity, sum to the trace $\operatorname{tr}(A) = c_1 + \cdots + c_n = s$, and $n - 1$ of them are $0$, so the last one is $s$.

Therefore the eigenvalues are
$$0, \text{ with multiplicity } n - 1, \qquad \text{and} \qquad c_1 + \cdots + c_n.$$
If $\mathbf{r} = \mathbf{0}$, then $A = 0$ and the only eigenvalue is $0$. If $s = 0$, then $0$ is the only eigenvalue.
