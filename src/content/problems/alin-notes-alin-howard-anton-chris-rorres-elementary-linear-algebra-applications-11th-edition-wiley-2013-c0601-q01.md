---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.7 (Leontief Economic Models)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex107"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 601 / book p. 587)"
rubric_files: []
has_diagram: false
---

## Problem

Using the fact that the column sums of an exchange matrix $E$ are all $1$, show that the column sums of $I - E$ are zero. From this, show that $I - E$ has zero determinant, and so $(I - E)\mathbf{p} = \mathbf{0}$ has nontrivial solutions for $\mathbf{p}$.

## Hint

A square matrix with a nonzero vector in its null space cannot be invertible. Find a vector that $(I - E)^T$ sends to zero.

## Solution

Let $E$ be $n \times n$ and let $\mathbf{1}$ be the column vector of $n$ ones. The statement that every column sum of $E$ equals $1$ is exactly $\mathbf{1}^T E = \mathbf{1}^T$, which transposes to $E^T\mathbf{1} = \mathbf{1}$.

The $j$-th column sum of $I - E$ is the $j$-th column sum of $I$ minus the $j$-th column sum of $E$, that is, $1 - 1 = 0$. In matrix form,
$$\mathbf{1}^T(I - E) = \mathbf{1}^T - \mathbf{1}^T = \mathbf{0}^T,$$
and transposing gives
$$(I - E)^T\mathbf{1} = (I - E^T)\mathbf{1} = \mathbf{1} - \mathbf{1} = \mathbf{0}.$$
So the nonzero vector $\mathbf{1}$ lies in the null space of $(I - E)^T$.

A square matrix and its transpose have the same determinant, and $(I - E)^T$ is singular because it has a nontrivial null space. Hence
$$\det(I - E) = \det\big((I - E)^T\big) = 0.$$

A square matrix with determinant $0$ is not invertible, so the homogeneous system $(I - E)\mathbf{p} = \mathbf{0}$ has a nontrivial solution $\mathbf{p} \neq \mathbf{0}$ (the null space has positive dimension). Such a $\mathbf{p}$ is precisely an equilibrium price vector of the closed Leontief model.
