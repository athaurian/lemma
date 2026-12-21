---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 61
question_label: "4.8 Exercise 30"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 272 / book p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove: If a matrix $A$ is not square, then either the row vectors or the column vectors of $A$ are linearly dependent.

## Hint

If $A$ is $m \times n$, the rank is at most $\min(m, n)$, while there are $m$ rows and $n$ columns.

## Solution

Let $A$ be $m \times n$ with $m \neq n$, and let $r = \operatorname{rank}(A) \le \min(m, n)$.

If $m < n$, then $r \le m < n$. The $n$ column vectors span a space of dimension $r < n$, so they are linearly dependent.

If $n < m$, then $r \le n < m$. The $m$ row vectors span a space of dimension $r < m$, so they are linearly dependent.

In either case at least one of the two sets is linearly dependent. $\blacksquare$
