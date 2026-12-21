---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 16
question_label: "16"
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

(For readers familiar with proof by induction) Let $A$ be an $n \times n$ matrix, let $\mathbf{x}_0$ be a unit vector in $R^n$, and define the sequence $\mathbf{x}_1, \mathbf{x}_2, \dots, \mathbf{x}_k, \dots$ by
$$\mathbf{x}_1 = \frac{A\mathbf{x}_0}{\lVert A\mathbf{x}_0 \rVert}, \quad \mathbf{x}_2 = \frac{A\mathbf{x}_1}{\lVert A\mathbf{x}_1 \rVert}, \quad \dots, \quad \mathbf{x}_k = \frac{A\mathbf{x}_{k-1}}{\lVert A\mathbf{x}_{k-1} \rVert}, \dots$$
Prove by induction that $\mathbf{x}_k = A^k\mathbf{x}_0/\lVert A^k\mathbf{x}_0 \rVert$.

## Hint

In the induction step, substitute the formula for $\mathbf{x}_k$ into the definition of $\mathbf{x}_{k+1}$ and use $\lVert cA^{k+1}\mathbf{x}_0 \rVert = |c|\,\lVert A^{k+1}\mathbf{x}_0 \rVert$.

## Solution

Base case $k = 1$: by definition $\mathbf{x}_1 = A\mathbf{x}_0/\lVert A\mathbf{x}_0 \rVert$, which is the formula with $k = 1$.

Induction step: assume $\mathbf{x}_k = A^k\mathbf{x}_0/\lVert A^k\mathbf{x}_0 \rVert$. Then
$$\mathbf{x}_{k+1} = \frac{A\mathbf{x}_k}{\lVert A\mathbf{x}_k \rVert} = \frac{A\left(A^k\mathbf{x}_0/\lVert A^k\mathbf{x}_0 \rVert\right)}{\lVert A\left(A^k\mathbf{x}_0/\lVert A^k\mathbf{x}_0 \rVert\right) \rVert} = \frac{A^{k+1}\mathbf{x}_0/\lVert A^k\mathbf{x}_0 \rVert}{\lVert A^{k+1}\mathbf{x}_0 \rVert/\lVert A^k\mathbf{x}_0 \rVert} = \frac{A^{k+1}\mathbf{x}_0}{\lVert A^{k+1}\mathbf{x}_0 \rVert},$$
where the positive scalar $\lVert A^k\mathbf{x}_0 \rVert$ factors out of the norm in the denominator. This proves the formula for $k+1$, so by induction it holds for every $k \ge 1$.
