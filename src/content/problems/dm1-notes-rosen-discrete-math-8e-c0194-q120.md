---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q120"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 120
question_label: "2.6 #31"
points: null
language: "en"
topics:
  - "propositional-logic"
  - "sets"
proposed_topics:
  - "boolean-matrices"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 218)"
has_diagram: false
audit_notes:
  - "Zero-one matrices are outside the locked dm1 taxonomy, so propositional-logic (Boolean operations) is the closest slug and boolean-matrices is proposed."
---

## Problem

In this exercise we show that the meet and join operations are commutative. Let $A$ and $B$ be $m \times n$ zero-one matrices. Show that

a) $A \vee B = B \vee A$.

b) $B \wedge A = A \wedge B$.

## Hint

Compare entries and use commutativity of $\vee$ and $\wedge$ on bits.

## Solution

a) $(A \vee B)_{ij} = a_{ij} \vee b_{ij} = b_{ij} \vee a_{ij} = (B \vee A)_{ij}$ for all $i, j$.

b) $(B \wedge A)_{ij} = b_{ij} \wedge a_{ij} = a_{ij} \wedge b_{ij} = (A \wedge B)_{ij}$ for all $i, j$.

All corresponding entries agree, so the matrices are equal.
