---
id: "dm1-notes-mcs-mit-c0111-q004"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 4
question_label: "4.4"
points: null
language: "en"
topics:
  - "sets"
  - "propositional-logic"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 127-128)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove

Theorem (Distributivity of union over intersection).
$$
A \cup (B \cap C) = (A \cup B) \cap (A \cup C) \tag{4.8}
$$

for all sets, $A, B, C$, by using a chain of iff's to show that
$$
x \in A \cup (B \cap C) \text{ IFF } x \in (A \cup B) \cap (A \cup C)
$$
for all elements $x$. You may assume the corresponding propositional equivalence 3.10.

## Hint

Expand membership in $\cup$ and $\cap$ until the statement becomes the propositional distributivity law $P \text{ OR } (Q \text{ AND } R) \equiv (P \text{ OR } Q) \text{ AND } (P \text{ OR } R)$, with $P$ standing for $x \in A$, $Q$ for $x \in B$ and $R$ for $x \in C$.

## Solution

For an arbitrary element $x$,
$$
\begin{aligned}
x \in A \cup (B \cap C)
&\iff (x \in A) \lor (x \in B \cap C) && (\text{def of } \cup)\\
&\iff (x \in A) \lor \bigl((x \in B) \land (x \in C)\bigr) && (\text{def of } \cap)\\
&\iff \bigl((x \in A) \lor (x \in B)\bigr) \land \bigl((x \in A) \lor (x \in C)\bigr) && (\text{propositional } 3.10)\\
&\iff (x \in A \cup B) \land (x \in A \cup C) && (\text{def of } \cup)\\
&\iff x \in (A \cup B) \cap (A \cup C). && (\text{def of } \cap)
\end{aligned}
$$
Every step is an equivalence for every $x$, so the two sets are equal.

## Rubric Notes

(No rubric exists for this unit.)
