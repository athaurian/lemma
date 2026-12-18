---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q123"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 123
question_label: "2.6 #34"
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

Let $A$ be an $n \times n$ zero-one matrix. Let $I$ be the $n \times n$ identity matrix. Show that $A \odot I = I \odot A = A$.

## Hint

In $(A \odot I)_{ij} = \bigvee_k \left(a_{ik} \wedge \delta_{kj}\right)$ every term with $k \ne j$ vanishes, and $a_{ij} \wedge 1 = a_{ij}$.

## Solution

The identity matrix has entries $\delta_{kj} = 1$ when $k = j$ and $0$ otherwise. For the Boolean product,

$$
(A \odot I)_{ij} = \bigvee_{k=1}^{n} \left(a_{ik} \wedge \delta_{kj}\right) = a_{ij} \wedge 1 = a_{ij},
$$

because all terms with $k \ne j$ contain the factor $0$. Hence $A \odot I = A$.

Similarly,

$$
(I \odot A)_{ij} = \bigvee_{k=1}^{n} \left(\delta_{ik} \wedge a_{kj}\right) = 1 \wedge a_{ij} = a_{ij},
$$

so $I \odot A = A$.
