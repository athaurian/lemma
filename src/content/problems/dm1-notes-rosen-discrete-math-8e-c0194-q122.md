---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q122"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 122
question_label: "2.6 #33"
points: null
language: "en"
topics:
  - "propositional-logic"
  - "sets"
proposed_topics:
  - "boolean-matrices"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 218)"
has_diagram: false
audit_notes:
  - "Zero-one matrices are outside the locked dm1 taxonomy, so propositional-logic (Boolean operations) is the closest slug and boolean-matrices is proposed."
---

## Problem

We will establish distributive laws of the meet over the join operation in this exercise. Let $A$, $B$, and $C$ be $m \times n$ zero-one matrices. Show that

a) $A \vee (B \wedge C) = (A \vee B) \wedge (A \vee C)$.

b) $A \wedge (B \vee C) = (A \wedge B) \vee (A \wedge C)$.

## Hint

Reduce to bits: for $a, b, c \in \{0,1\}$ show $a \vee (b \wedge c) = (a \vee b) \wedge (a \vee c)$ and $a \wedge (b \vee c) = (a \wedge b) \vee (a \wedge c)$ by considering the two cases $a = 0$ and $a = 1$.

## Solution

For bits $a, b, c$:

If $a = 0$: $a \vee (b \wedge c) = b \wedge c$ and $(a \vee b) \wedge (a \vee c) = b \wedge c$. If $a = 1$: $a \vee (b \wedge c) = 1$ and $(a \vee b) \wedge (a \vee c) = 1 \wedge 1 = 1$. Hence $a \vee (b \wedge c) = (a \vee b) \wedge (a \vee c)$.

If $a = 0$: $a \wedge (b \vee c) = 0$ and $(a \wedge b) \vee (a \wedge c) = 0 \vee 0 = 0$. If $a = 1$: $a \wedge (b \vee c) = b \vee c$ and $(a \wedge b) \vee (a \wedge c) = b \vee c$. Hence $a \wedge (b \vee c) = (a \wedge b) \vee (a \wedge c)$.

Applying these identities entrywise with $a = a_{ij}$, $b = b_{ij}$, $c = c_{ij}$ gives a) and b).
