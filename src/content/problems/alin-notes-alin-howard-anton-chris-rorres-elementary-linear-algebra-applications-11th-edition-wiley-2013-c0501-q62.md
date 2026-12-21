---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 514 / book p. 500)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $A$ is any $n \times n$ matrix, then $A$ can be factored as $A = PLU$, where $L$ is lower triangular, $U$ is upper triangular, and $P$ can be obtained by interchanging the rows of $I_n$ appropriately. [Hint: Let $U$ be a row echelon form of $A$, and let all row interchanges required in the reduction of $A$ to $U$ be performed first.]

## Hint

Perform all needed row interchanges first, then eliminate without further interchanges and apply Theorem 9.1.1.

## Solution

Reduce $A$ to a row echelon form $U$ by Gaussian elimination, performing all row interchanges at the start. Let $P$ be the product of the elementary matrices of those interchanges, so that $P$ is a permutation matrix, obtained by interchanging rows of $I_n$.

By construction $PA$ reduces to $U$ by Gaussian elimination without row interchanges. By Theorem 9.1.1,
$$PA = LU$$
with $L$ lower triangular. Since $P$ is a permutation matrix, $P^{-1} = P^T$ is again a permutation matrix, so
$$A = P^{-1}LU = (P^T)LU,$$
which is of the required form $A = P'LU$ with $P' = P^T$ a permutation matrix.
