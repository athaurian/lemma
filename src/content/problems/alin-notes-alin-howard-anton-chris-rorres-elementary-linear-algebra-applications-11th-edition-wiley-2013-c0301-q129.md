---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Proofs

40. Prove that if $A$ is a diagonalizable matrix, then the rank of $A$ is the number of nonzero eigenvalues of $A$.

## Hint

Use $A=PDP^{-1}$ and the invariance of rank under multiplication by invertible matrices.

## Solution

If $A$ is diagonalizable, then $A=PDP^{-1}$ with $P$ invertible and $D$ diagonal. Similar matrices have the same rank, so
$$\text{rank}(A)=\text{rank}(D).$$
For a diagonal matrix $D=\text{diag}(d_1,\dots,d_n)$, the rank is exactly the number of nonzero diagonal entries, since its columns are the standard basis vectors scaled by the $d_i$. The diagonal entries of $D$ are the eigenvalues of $A$, each repeated according to its algebraic multiplicity. Therefore
$$\text{rank}(A)=\#\{i: d_i\ne 0\},$$
that is, the number of nonzero eigenvalues of $A$ counted with multiplicity.
