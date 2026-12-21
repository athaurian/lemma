---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 40
question_label: "4.8 Exercise 9"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 271 / book p. 257)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, use the information in the table to:

(i) find the dimensions of the row space of $A$, column space of $A$, null space of $A$, and null space of $A^T$

(ii) determine whether or not the linear system $A\mathbf{x} = \mathbf{b}$ is consistent

(iii) find the number of parameters in the general solution of each system in (ii) that is consistent.

| | (a) | (b) | (c) | (d) | (e) | (f) | (g) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Size of $A$ | $3 \times 3$ | $3 \times 3$ | $3 \times 3$ | $5 \times 9$ | $5 \times 9$ | $4 \times 4$ | $6 \times 2$ |
| Rank($A$) | 3 | 2 | 1 | 2 | 2 | 0 | 2 |
| Rank[$A \mid \mathbf{b}$] | 3 | 3 | 1 | 2 | 3 | 0 | 2 |

## Hint

If $A$ is $m \times n$ with rank $r$: row and column spaces have dimension $r$, the null space of $A$ has dimension $n - r$, the null space of $A^T$ has dimension $m - r$, and the system is consistent exactly when $\operatorname{rank}[A \mid \mathbf{b}] = r$.

## Solution

For each part $\dim(\operatorname{row}) = \dim(\operatorname{col}) = \operatorname{rank}(A)$, $\dim(\operatorname{null}) = n - \operatorname{rank}(A)$, and $\dim(\operatorname{null}(A^T)) = m - \operatorname{rank}(A)$.

| Part | row | col | null | null($A^T$) | consistent | parameters |
| --- | --- | --- | --- | --- | --- | --- |
| (a) | 3 | 3 | 0 | 0 | yes | 0 |
| (b) | 2 | 2 | 1 | 1 | no | none |
| (c) | 1 | 1 | 2 | 2 | yes | 2 |
| (d) | 2 | 2 | 7 | 3 | yes | 7 |
| (e) | 2 | 2 | 7 | 3 | no | none |
| (f) | 0 | 0 | 4 | 4 | yes | 4 |
| (g) | 2 | 2 | 0 | 4 | yes | 0 |

**(ii)** The system is consistent exactly when $\operatorname{rank}[A \mid \mathbf{b}] = \operatorname{rank}(A)$, which fails only for (b) and (e).

**(iii)** For a consistent system the number of parameters is $n - \operatorname{rank}(A)$, giving the last column of the table.
