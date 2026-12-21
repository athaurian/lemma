---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 9 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch9sup"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 539 / book p. 525)"
rubric_files: []
has_diagram: false
---

## Problem

If $P$ is the standard matrix for the orthogonal projection of $R^n$ onto a subspace $W$, what can you say about the singular values of $P$?

## Hint

An orthogonal projection matrix is symmetric and idempotent, so $P^TP = P^2 = P$.

## Solution

The matrix $P$ satisfies $P = P^T$ and $P^2 = P$. Hence
\[P^TP = P^2 = P.\]
The eigenvalues of $P$ are $1$ (for vectors in $W$) and $0$ (for vectors in $W^\perp$), with multiplicities $\dim W$ and $n - \dim W$. The singular values are the square roots of these eigenvalues, so the singular values of $P$ are
\[\underbrace{1, 1, \dots, 1}_{\dim W}, \underbrace{0, 0, \dots, 0}_{n - \dim W}.\]
In particular, the largest singular value is $1$ (unless $W = \{0\}$), and $P$ has $\dim W$ singular values equal to $1$.
