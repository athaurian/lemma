---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 355 / book p. 341)"
rubric_files: []
has_diagram: false
---

## Problem

If $P$ is an $n \times n$ stochastic matrix, and if $M$ is a $1 \times n$ matrix whose entries are all 1's, then $MP = $ ______.

## Hint

Look at one entry of $MP$ and use the fact that each column of $P$ sums to 1.

## Solution

The $j$-th entry of $MP$ is
$$(MP)_j = \sum_{i=1}^{n} M_i p_{ij} = \sum_{i=1}^{n} p_{ij} = 1,$$
because column $j$ of the stochastic matrix $P$ sums to $1$. Since every entry of $MP$ is $1$,
$$MP = M.$$
Equivalently, the all-ones row vector is a left eigenvector of every stochastic matrix corresponding to the eigenvalue $1$.
