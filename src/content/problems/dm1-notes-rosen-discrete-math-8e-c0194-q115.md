---
id: dm1-notes-rosen-discrete-math-8e-c0194-q115
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0194
question_number: 115
question_label: '2.6 #26'
points: null
language: en
topics:
- propositional-logic
- sets
proposed_topics:
- boolean-matrices
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q115.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 218)
has_diagram: false
audit_notes:
- Zero-one matrices are outside the locked dm1 taxonomy, so propositional-logic (Boolean operations) is the closest slug and boolean-matrices is proposed.
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0194-q116
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0194-q116
---

## Problem

Let

$$
A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} \quad \text{and} \quad B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.
$$

Find

a) $A \vee B$.

b) $A \wedge B$.

c) $A \odot B$.

## Hint

The join takes entrywise $\vee$ (or), the meet entrywise $\wedge$ (and), and the Boolean product uses $\vee$ in place of addition and $\wedge$ in place of multiplication.

## Solution

a) $A \vee B = \begin{bmatrix} 1 \vee 0 & 1 \vee 1 \\ 0 \vee 1 & 1 \vee 0 \end{bmatrix} = \boxed{\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}}$.

b) $A \wedge B = \begin{bmatrix} 1 \wedge 0 & 1 \wedge 1 \\ 0 \wedge 1 & 1 \wedge 0 \end{bmatrix} = \boxed{\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}}$.

c) $A \odot B = \begin{bmatrix} (1 \wedge 0) \vee (1 \wedge 1) & (1 \wedge 1) \vee (1 \wedge 0) \\ (0 \wedge 0) \vee (1 \wedge 1) & (0 \wedge 1) \vee (1 \wedge 0) \end{bmatrix} = \boxed{\begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}}$.
