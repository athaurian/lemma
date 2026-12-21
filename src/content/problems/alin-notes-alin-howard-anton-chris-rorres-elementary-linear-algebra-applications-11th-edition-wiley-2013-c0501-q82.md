---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q82"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 17
question_label: "17"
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

(For readers familiar with proof by induction) Let $A$ be an $n \times n$ matrix, let $\mathbf{x}_0$ be a nonzero vector in $R^n$, and define the sequence $\mathbf{x}_1, \mathbf{x}_2, \dots, \mathbf{x}_k, \dots$ by
$$\mathbf{x}_1 = \frac{A\mathbf{x}_0}{\max(A\mathbf{x}_0)}, \quad \mathbf{x}_2 = \frac{A\mathbf{x}_1}{\max(A\mathbf{x}_1)}, \quad \dots, \quad \mathbf{x}_k = \frac{A\mathbf{x}_{k-1}}{\max(A\mathbf{x}_{k-1})}, \dots$$
Prove by induction that
$$\mathbf{x}_k = \frac{A^k\mathbf{x}_0}{\max(A^k\mathbf{x}_0)}.$$

## Hint

In the induction step use that $\max(c\mathbf{z}) = c\max(\mathbf{z})$ for every positive scalar $c$.

## Solution

Base case $k = 1$: by definition $\mathbf{x}_1 = A\mathbf{x}_0/\max(A\mathbf{x}_0)$.

Induction step: assume $\mathbf{x}_k = A^k\mathbf{x}_0/\max(A^k\mathbf{x}_0)$. Since $\max(A^k\mathbf{x}_0) > 0$ for $\mathbf{x}_0 \neq \mathbf{0}$ and $A$ invertible along this nonzero sequence, the scaling is positive, so
$$\max\left(\frac{A^{k+1}\mathbf{x}_0}{\max(A^k\mathbf{x}_0)}\right) = \frac{\max(A^{k+1}\mathbf{x}_0)}{\max(A^k\mathbf{x}_0)}.$$
Therefore
$$\mathbf{x}_{k+1} = \frac{A\mathbf{x}_k}{\max(A\mathbf{x}_k)} = \frac{A\left(A^k\mathbf{x}_0/\max(A^k\mathbf{x}_0)\right)}{\max\left(A\left(A^k\mathbf{x}_0/\max(A^k\mathbf{x}_0)\right)\right)} = \frac{A^{k+1}\mathbf{x}_0/\max(A^k\mathbf{x}_0)}{\max(A^{k+1}\mathbf{x}_0)/\max(A^k\mathbf{x}_0)} = \frac{A^{k+1}\mathbf{x}_0}{\max(A^{k+1}\mathbf{x}_0)}.$$
This proves the formula for $k+1$, so by induction it holds for every $k \ge 1$.
