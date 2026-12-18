---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q124"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 124
question_label: "2.6 #35"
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

In this exercise we will show that the Boolean product of zero-one matrices is associative. Assume that $A$ is an $m \times p$ zero-one matrix, $B$ is a $p \times k$ zero-one matrix, and $C$ is a $k \times n$ zero-one matrix. Show that $A \odot (B \odot C) = (A \odot B) \odot C$.

## Hint

Expand both sides of the $(i,j)$ entry into a disjunction of terms $a_{iq} \wedge b_{qr} \wedge c_{rj}$ and use distributivity of $\wedge$ over $\vee$.

## Solution

Both sides are $m \times n$ zero-one matrices. Compute

$$
\left((A \odot B) \odot C\right)_{ij}
= \bigvee_{r=1}^{k} \left((A \odot B)_{ir} \wedge c_{rj}\right)
= \bigvee_{r=1}^{k} \left( \bigvee_{q=1}^{p} \left(a_{iq} \wedge b_{qr}\right) \wedge c_{rj} \right).
$$

Using distributivity of $\wedge$ over $\vee$ (Exercise 33),

$$
= \bigvee_{r=1}^{k} \bigvee_{q=1}^{p} \left(a_{iq} \wedge b_{qr} \wedge c_{rj}\right)
= \bigvee_{q=1}^{p} \left(a_{iq} \wedge \bigvee_{r=1}^{k} \left(b_{qr} \wedge c_{rj}\right)\right)
= \bigvee_{q=1}^{p} \left(a_{iq} \wedge (B \odot C)_{qj}\right)
= \left(A \odot (B \odot C)\right)_{ij}.
$$

The disjunction is $1$ exactly when some triple $(q, r)$ has $a_{iq} = b_{qr} = c_{rj} = 1$, a condition that does not depend on the order of association. Hence all entries agree and $A \odot (B \odot C) = (A \odot B) \odot C$.
