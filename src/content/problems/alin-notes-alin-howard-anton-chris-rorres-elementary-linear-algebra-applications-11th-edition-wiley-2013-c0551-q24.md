---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.4, Exercise Set 10.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es104"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 574 / book p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

Verify that if $P$ is a $k \times k$ regular transition matrix all of whose row sums are equal to 1, then the entries of its steady-state vector are all equal to $1/k$.

## Hint

Check that the vector with all entries $1/k$ satisfies $Pq = q$, and recall that the steady-state vector of a regular matrix is unique.

## Solution

Let $q$ be the vector whose $k$ entries all equal $1/k$. Since the row sums of $P$ are all $1$, the $i$th entry of $Pq$ is
$$\sum_{j=1}^{k} p_{ij}\frac{1}{k} = \frac{1}{k}\sum_{j=1}^{k} p_{ij} = \frac{1}{k} = q_i.$$
So $Pq = q$, and $q$ is a probability vector. By Theorem 10.4.4 a regular transition matrix has exactly one probability vector satisfying $Pq = q$, so this is the steady-state vector.
