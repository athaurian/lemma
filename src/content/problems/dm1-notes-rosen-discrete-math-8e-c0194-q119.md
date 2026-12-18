---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q119"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 119
question_label: "2.6 #30"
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

Let $A$ be a zero-one matrix. Show that

a) $A \vee A = A$.

b) $A \wedge A = A$.

## Hint

For each entry $a \in \{0,1\}$, check $a \vee a = a$ and $a \wedge a = a$.

## Solution

a) For each $i, j$, $(A \vee A)_{ij} = a_{ij} \vee a_{ij} = a_{ij}$, since $0 \vee 0 = 0$ and $1 \vee 1 = 1$. All entries agree, so $A \vee A = A$.

b) For each $i, j$, $(A \wedge A)_{ij} = a_{ij} \wedge a_{ij} = a_{ij}$, since $0 \wedge 0 = 0$ and $1 \wedge 1 = 1$. Hence $A \wedge A = A$.
