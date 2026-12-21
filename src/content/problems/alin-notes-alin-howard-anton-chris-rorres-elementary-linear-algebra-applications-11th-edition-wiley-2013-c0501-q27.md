---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 502 / book p. 488)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$ and $B$ be similar matrices. Prove:

(a) $A^T$ and $B^T$ are similar.

(b) If $A$ and $B$ are invertible, then $A^{-1}$ and $B^{-1}$ are similar.

## Hint

Write $A = P^{-1}BP$ and use $(P^{-1})^T = (P^T)^{-1}$ in part (a), then invert in part (b).

## Solution

Suppose $A = P^{-1}BP$ with $P$ invertible.

(a) Transposing,
$$A^T = (P^{-1}BP)^T = P^T B^T (P^{-1})^T = P^T B^T (P^T)^{-1}.$$
With $Q = P^T$ invertible, this says $B^T = Q^{-1}A^TQ$, so $A^T$ and $B^T$ are similar.

(b) If $A$ and $B$ are invertible, taking inverses gives
$$A^{-1} = (P^{-1}BP)^{-1} = P^{-1}B^{-1}P,$$
so $A^{-1}$ and $B^{-1}$ are similar.
