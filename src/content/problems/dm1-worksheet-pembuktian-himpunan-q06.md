---
id: dm1-worksheet-pembuktian-himpunan-q06
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Worksheet Discrete Mathematics 1 - Pembuktian Himpunan
paper_slug: dm1-worksheet-pembuktian-himpunan
question_number: 6
question_label: Latihan 1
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
- The printed expression has no parentheses. Read left to right the identity is false (counterexample in the Solution); the Solution also proves the grouped reading $A \cup (B - A) = A \cup B$, which is true.
duplicate_of: dm1-worksheet-pembuktian-himpunan-q07
also_appeared_in:
- dm1-worksheet-pembuktian-himpunan-q07
---

## Problem

1. Buktikan $A \cup B - A = A \cup B$

## Hint

Read the expression as written first and test it on tiny sets before proving anything. For the true identity, prove the two inclusions separately and use $B - A = B \cap \overline{A}$.

## Solution

Read literally, left to right, $A \cup B - A$ means $(A \cup B) - A$, and the printed identity is false. Take $A = \{0\}$ and $B = \emptyset$:

$$(A \cup B) - A = \{0\} - \{0\} = \emptyset \neq \{0\} = A \cup B.$$

No proof of the statement as printed exists. If the intended grouping is $A \cup (B - A)$, the identity

$$A \cup (B - A) = A \cup B$$

is true. Here is its proof.

**$A \cup (B - A) \subseteq A \cup B$.** Let $x \in A \cup (B - A)$. If $x \in A$ then $x \in A \cup B$. Otherwise $x \in B - A$, so $x \in B$ and $x \notin A$, and again $x \in A \cup B$.

**$A \cup B \subseteq A \cup (B - A)$.** Let $x \in A \cup B$. If $x \in A$ then $x \in A \cup (B - A)$. If $x \notin A$, then $x \in B$ and $x \notin A$, so $x \in B - A \subseteq A \cup (B - A)$.

The two inclusions prove $A \cup (B - A) = A \cup B$. $\blacksquare$
