---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q121"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 121
question_label: "2.6 #32"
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

In this exercise we show that the meet and join operations are associative. Let $A$, $B$, and $C$ be $m \times n$ zero-one matrices. Show that

a) $(A \vee B) \vee C = A \vee (B \vee C)$.

b) $(A \wedge B) \wedge C = A \wedge (B \wedge C)$.

## Hint

Compare entries and use associativity of $\vee$ and $\wedge$ on bits.

## Solution

a) $\left((A \vee B) \vee C\right)_{ij} = (a_{ij} \vee b_{ij}) \vee c_{ij} = a_{ij} \vee (b_{ij} \vee c_{ij}) = \left(A \vee (B \vee C)\right)_{ij}$.

b) $\left((A \wedge B) \wedge C\right)_{ij} = (a_{ij} \wedge b_{ij}) \wedge c_{ij} = a_{ij} \wedge (b_{ij} \wedge c_{ij}) = \left(A \wedge (B \wedge C)\right)_{ij}$.

Both identities hold entrywise, so the matrices are equal.
