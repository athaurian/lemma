---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q069"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 18
question_label: "18"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 167)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

18. Given sets $A$ and $B$ in a universe $U$, draw the Venn diagrams of each of these sets.

a) $A \to B = \{x \in U \mid x \in A \to x \in B\}$

b) $A \leftrightarrow B = \{x \in U \mid x \in A \leftrightarrow x \in B\}$

## Hint

Recall $p \to q \equiv \neg p \vee q$ and $p \leftrightarrow q \equiv (p \wedge q) \vee (\neg p \wedge \neg q)$, then shade the corresponding region of the two circles.

## Solution

Work in a rectangle $U$ with overlapping circles $A$ and $B$.

a) $A \to B = \{x \mid x \in A \to x \in B\} = \{x \mid x \notin A \text{ or } x \in B\} = \boxed{\overline{A} \cup B}$. Shade everything outside $A$, plus the part of $B$ inside $A$: i.e. all of $B$ and the outside of $A$. The only unshaded region is $A - B$.

b) $A \leftrightarrow B = \{x \mid x \in A \leftrightarrow x \in B\}$: $x$ is in the set exactly when "$x \in A$" and "$x \in B$" have the same truth value. Shade $A \cap B$ and $\overline{A \cap B}$ (the region outside both circles): $A \leftrightarrow B = \boxed{(A \cap B) \cup (\overline{A} \cap \overline{B})}$. The unshaded regions are $(A - B)$ and $(B - A)$.
