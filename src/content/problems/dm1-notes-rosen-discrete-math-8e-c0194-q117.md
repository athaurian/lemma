---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q117"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 117
question_label: "2.6 #28"
points: null
language: "en"
topics:
  - "propositional-logic"
  - "sets"
proposed_topics:
  - "boolean-matrices"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q117.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 218)"
has_diagram: false
audit_notes:
  - "Zero-one matrices are outside the locked dm1 taxonomy, so propositional-logic (Boolean operations) is the closest slug and boolean-matrices is proposed."
---

## Problem

Find the Boolean product of $A$ and $B$, where

$$
A = \begin{bmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 1 \\ 1 & 1 & 1 & 1 \end{bmatrix} \quad \text{and} \quad B = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 1 & 1 \\ 1 & 0 \end{bmatrix}.
$$

## Hint

For each entry, take the disjunction over $k$ of $a_{ik} \wedge b_{kj}$.

## Solution

$$
A \odot B = \boxed{\begin{bmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 1 \end{bmatrix}}.
$$

For example, the $(1,1)$ entry is $(1 \wedge 1) \vee (0 \wedge 0) \vee (0 \wedge 1) \vee (1 \wedge 1) = 1$, and the $(1,2)$ entry is $(1 \wedge 0) \vee (0 \wedge 1) \vee (0 \wedge 1) \vee (1 \wedge 0) = 0$.
