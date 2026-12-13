---
id: dm1-worksheet-pembuktian-himpunan-q07
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Worksheet Discrete Mathematics 1 - Pembuktian Himpunan
paper_slug: dm1-worksheet-pembuktian-himpunan
question_number: 7
question_label: Latihan 2
points: null
language: id
topics:
- sets
- proof-methods
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
source_files:
- md_01/worksheets/pembuktian_himpunan.pdf (p. 7)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The printed expression has no parentheses; the Solution proves the left-to-right reading $(A \cup B) - A$ and notes that the grouped reading $A \cup (B - A)$ also satisfies the claim.
duplicate_of: null
also_appeared_in:
- dm1-worksheet-pembuktian-himpunan-q06
---

## Problem

2. Buktikan $A \cup B - A \subseteq A \cup B \cup C$

## Hint

To prove $X \subseteq Y$, take an arbitrary $x \in X$ and show $x \in Y$. Here $x \in (A \cup B) - A$ means both $x \in A \cup B$ and $x \notin A$, which pins $x$ inside $B$.

## Solution

Read left to right, $A \cup B - A$ means $(A \cup B) - A$. Let $x \in (A \cup B) - A$. Then $x \in A \cup B$ and $x \notin A$. From $x \in A \cup B$ and $x \notin A$ it follows that $x \in B$. Since $B \subseteq B \cup C \subseteq A \cup B \cup C$, we conclude $x \in A \cup B \cup C$. As $x$ was arbitrary,

$$(A \cup B) - A \subseteq A \cup B \cup C.$$

The claim is also true under the grouped reading: if $x \in A \cup (B - A)$, then $x \in A$ or $x \in B$, so $x \in A \cup B \subseteq A \cup B \cup C$. $\blacksquare$
