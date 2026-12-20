---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q254"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If the entries in each row of an $n \times n$ matrix $A$ add up to zero, then the determinant of $A$ is zero. [Hint: Consider the product $Ax$, where $x$ is the $n \times 1$ matrix, each of whose entries is one.]

## Hint

A nonzero vector in the null space of $A$ forces $A$ to be singular.

## Solution

Let $\mathbf{x}$ be the $n \times 1$ matrix whose entries are all one. The $i$-th entry of $A\mathbf{x}$ is the sum of the entries in the $i$-th row of $A$, which is zero by hypothesis. Hence

$$A\mathbf{x} = \mathbf{0}.$$

Since $\mathbf{x} \neq \mathbf{0}$, the matrix $A$ has a nontrivial vector in its null space, so $A$ is not invertible. Therefore $\det(A) = 0$.

Equivalently, the columns $\mathbf{c}_1, \dots, \mathbf{c}_n$ of $A$ satisfy $\mathbf{c}_1 + \dots + \mathbf{c}_n = \mathbf{0}$, so they are linearly dependent.
