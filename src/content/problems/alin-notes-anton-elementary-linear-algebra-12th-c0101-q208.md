---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q208"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 140)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that if $A$ is upper triangular and $B_{ij}$ is the matrix that results when the $i$th row and $j$th column of $A$ are deleted, then $B_{ij}$ is upper triangular if $i < j$.

## Hint

Track how indices shift when a row and a column are deleted, and show that every entry below the diagonal of $B_{ij}$ comes from an entry below the diagonal of $A$.

## Solution

Let $B = B_{ij}$ and let $p > q$ be a position below the main diagonal of $B$. The entry $B_{pq}$ equals $A_{rs}$, where

$$r = \begin{cases} p & p < i \\ p+1 & p \ge i \end{cases}, \qquad s = \begin{cases} q & q < j \\ q+1 & q \ge j \end{cases}.$$

Since $A$ is upper triangular, $A_{rs} = 0$ whenever $r > s$. So it suffices to prove $r > s$.

Case $p \ge i$: then $r = p + 1 \ge q + 2 > q + 1 \ge s$.

Case $p < i$: then $r = p > q$. If $q \ge j$, then $q \ge j > i > p$, contradicting $p > q$. Hence $q < j$ and $s = q < p = r$.

In both cases $r > s$, so $B_{pq} = A_{rs} = 0$ for every $p > q$. Therefore $B_{ij}$ is upper triangular.
