---
id: dm1-notes-rosen-discrete-math-8e-c0194-q105
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0194
question_number: 105
question_label: '2.6 #16'
points: null
language: en
topics:
- sets
proposed_topics:
- matrices
- matrix-arithmetic
difficulty: 1
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 217)
has_diagram: false
audit_notes:
- Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed.
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q093
- dm1-notes-rosen-discrete-math-8e-c0144-q092
---

## Problem

Show that $(A^t)^t = A$.

## Hint

Compare the $(i,j)$ entries: transposing swaps the roles of rows and columns, and doing it twice restores them.

## Solution

For any $i, j$,

$$
\left((A^t)^t\right)_{ij} = \left(A^t\right)_{ji} = a_{ij}.
$$

Every entry agrees with the corresponding entry of $A$, hence $(A^t)^t = A$.
