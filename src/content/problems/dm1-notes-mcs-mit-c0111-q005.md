---
id: "dm1-notes-mcs-mit-c0111-q005"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 5
question_label: "4.5"
points: null
language: "en"
topics:
  - "sets"
  - "propositional-logic"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 128)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove De Morgan's Law for set equality
$$
\overline{A \cap B} = \overline{A} \cup \overline{B}. \tag{4.9}
$$

by showing with a chain of IFF's that $x \in$ the left-hand side of (4.9) iff $x \in$ the right-hand side. You may assume the propositional version (3.14) of De Morgan's Law.

## Hint

Fix an element $x$ of the domain of discourse. Then $x \in \overline{A \cap B}$ means $\text{NOT}(x \in A \text{ AND } x \in B)$, and De Morgan's propositional law turns this into $(x \notin A) \text{ OR } (x \notin B)$.

## Solution

Let $x$ be any element of the domain of discourse $D$. Then
$$
\begin{aligned}
x \in \overline{A \cap B}
&\iff \text{NOT}\,(x \in A \cap B) && (\text{def of complement})\\
&\iff \text{NOT}\,(x \in A \text{ AND } x \in B) && (\text{def of } \cap)\\
&\iff \text{NOT}\,(x \in A) \text{ OR } \text{NOT}\,(x \in B) && (\text{propositional } 3.14)\\
&\iff (x \in \overline{A}) \lor (x \in \overline{B}) && (\text{def of complement})\\
&\iff x \in \overline{A} \cup \overline{B}. && (\text{def of } \cup)
\end{aligned}
$$
Since this holds for every $x \in D$, the sets $\overline{A \cap B}$ and $\overline{A} \cup \overline{B}$ have the same elements and hence are equal.

## Rubric Notes

(No rubric exists for this unit.)
