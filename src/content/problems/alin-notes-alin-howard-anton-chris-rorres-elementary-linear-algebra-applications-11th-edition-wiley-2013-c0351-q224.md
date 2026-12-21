---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q224"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 54
question_label: "54"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 392 / book p. 378)"
rubric_files: []
has_diagram: false
---

## Problem

Show that matrix $Q$ in Example 10 has the property $QQ^{T} = I_{3}$, and prove that every $m \times n$ matrix $Q$ with orthonormal column vectors has the property $QQ^{T} = I_{m}$.

## Hint

Compute $QQ^{T}$ directly for the $3 \times 3$ matrix $Q$ of Example 10. For the general claim, note that $QQ^{T}$ is the matrix of the orthogonal projection onto the column space of $Q$, and check what the claim requires when $n < m$.

## Solution

In Example 10,
$$Q = \begin{bmatrix} \frac{1}{\sqrt{3}} & -\frac{2}{\sqrt{6}} & 0 \\ \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{6}} & -\frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{6}} & \frac{1}{\sqrt{2}} \end{bmatrix}.$$
The columns are orthonormal, and for this square matrix
$$QQ^{T} = \begin{bmatrix} \frac{1}{3} + \frac{4}{6} + 0 & \frac{1}{3} - \frac{2}{6} + 0 & \frac{1}{3} - \frac{2}{6} + 0 \\ \frac{1}{3} - \frac{2}{6} + 0 & \frac{1}{3} + \frac{1}{6} + \frac{1}{2} & \frac{1}{3} + \frac{1}{6} - \frac{1}{2} \\ \frac{1}{3} - \frac{2}{6} + 0 & \frac{1}{3} + \frac{1}{6} - \frac{1}{2} & \frac{1}{3} + \frac{1}{6} + \frac{1}{2} \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} = I_{3}.$$

For the general claim, let $Q$ be $m \times n$ with orthonormal columns $\mathbf{q}_{1}, \dots, \mathbf{q}_{n}$. Then
$$(Q^{T}Q)_{ij} = \mathbf{q}_{i} \cdot \mathbf{q}_{j} = \delta_{ij},$$
so $Q^{T}Q = I_{n}$ always.

The product $QQ^{T}$ is the matrix of the orthogonal projection of $R^{m}$ onto the column space $\operatorname{col}(Q)$: it is symmetric, $(QQ^{T})^{2} = Q(Q^{T}Q)Q^{T} = QQ^{T}$, and its column space is $\operatorname{col}(Q)$. Hence
$$QQ^{T} = I_{m} \iff \operatorname{col}(Q) = R^{m} \iff \operatorname{rank}(Q) = m,$$
that is, exactly when the $n$ orthonormal columns span $R^{m}$. In particular this holds whenever $m = n$: then $Q^{T}Q = I_{n}$ makes $Q$ invertible, so $Q^{T} = Q^{-1}$ and $QQ^{T} = I_{n}$.

The claim as printed fails when $n < m$. For example, with $m = 3$ and $n = 2$,
$$Q = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{bmatrix} \quad\text{has}\quad Q^{T}Q = I_{2} \quad\text{but}\quad QQ^{T} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix} \neq I_{3}.$$
So the correct general statement is $Q^{T}Q = I_{n}$, with $QQ^{T} = I_{m}$ exactly when $Q$ has full row rank (for instance, when $Q$ is square).
