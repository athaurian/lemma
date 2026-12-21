---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.20 (Internet Search Engines)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1020"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 726 / book p. 712)"
rubric_files: []
has_diagram: false
---

## Problem

Show that starting with an initial state vector with equal entries in the iterative scheme $\mathbf{x}^{(k)} = M\mathbf{x}^{(k-1)}$ is equivalent to averaging the iterates obtained by starting with each of the pages in the webgraph individually.

## Hint

The scheme is linear in the initial vector: $M^{k}$ distributes over sums and scalar multiples. The equal-entry vector is $\frac{1}{n}\sum_{j=1}^{n}\mathbf{e}_j$, where $\mathbf{e}_j$ is the state vector concentrated on page $j$.

## Solution

Let $\mathbf{e}_j$ denote the state vector with a $1$ in position $j$ and zeros elsewhere, so that the initial vector with equal entries is
$$\mathbf{x}^{(0)} = \frac{1}{n}\sum_{j=1}^{n}\mathbf{e}_j.$$
By linearity of matrix multiplication,
$$\mathbf{x}^{(k)} = M^{k}\mathbf{x}^{(0)} = M^{k}\left( \frac{1}{n}\sum_{j=1}^{n}\mathbf{e}_j \right) = \frac{1}{n}\sum_{j=1}^{n}M^{k}\mathbf{e}_j.$$
Each $M^{k}\mathbf{e}_j$ is the $k$th iterate obtained by starting on page $j$ alone. Therefore the $k$th iterate from the equal-entry start is exactly the average of the $k$th iterates obtained from the $n$ single-page starts.
