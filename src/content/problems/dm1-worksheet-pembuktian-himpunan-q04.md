---
id: "dm1-worksheet-pembuktian-himpunan-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet Discrete Mathematics 1 - Pembuktian Himpunan"
paper_slug: "dm1-worksheet-pembuktian-himpunan"
question_number: 4
question_label: "Contoh 4"
points: null
language: "mixed"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-pembuktian-himpunan-q04.py"
source_files:
  - "md_01/worksheets/pembuktian_himpunan.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The printed membership table is a low-resolution screenshot whose OCR is garbled. The table was rebuilt row by row from the set definitions and every cell was checked exhaustively by the verification script."
  - "The source prints a worked solution; the Solution section transcribes it."
---

## Problem

Contoh 4

Use a membership table to show that $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$.

## Hint

A membership table has one row for each of the $2^3 = 8$ combinations of membership in $A$, $B$, and $C$. Compute the column $B \cup C$ first, then the two sides of the identity column by column.

## Solution

The membership table for these combinations of sets is shown in Table 2. This table has eight rows. Because the columns for $A \cap (B \cup C)$ and $(A \cap B) \cup (A \cap C)$ are the same, the identity is valid.

Table 2. A Membership Table for the Distributive Property.

| $A$ | $B$ | $C$ | $B \cup C$ | $A \cap (B \cup C)$ | $A \cap B$ | $A \cap C$ | $(A \cap B) \cup (A \cap C)$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 1 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

For example, in the second row $A = 1$, $B = 1$, $C = 0$, so $B \cup C = 1$, $A \cap (B \cup C) = 1$, $A \cap B = 1$, $A \cap C = 0$, and $(A \cap B) \cup (A \cap C) = 1$. In the fifth row $A = 0$: every column that starts with an intersection with $A$ is $0$. The two final columns agree in all eight rows, which proves the identity.
