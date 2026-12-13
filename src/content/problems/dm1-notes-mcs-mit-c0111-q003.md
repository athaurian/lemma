---
id: "dm1-notes-mcs-mit-c0111-q003"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 3
question_label: "4.3"
points: null
language: "en"
topics:
  - "sets"
  - "propositional-logic"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0111-q003.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 127)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Set Formulas and Propositional Formulas.

(a) Verify that the propositional formula $(P \text{ AND } Q) \text{ OR } (P \text{ AND } \overline{Q})$ is equivalent to $P$.

(b) Prove that
$$A = (A - B) \cup (A \cap B)$$
for all sets, $A, B$, by showing
$$x \in A \text{ IFF } x \in (A - B) \cup (A \cap B)$$
for all elements $x$ using the equivalence of part (a) in a chain of IFF's.

## Hint

For (a), use distributivity or a truth table: exactly one of $Q$ and $\overline{Q}$ is true. For (b), rewrite $x \in A - B$ as $x \in A \text{ AND } x \notin B$ and $x \in A \cap B$ as $x \in A \text{ AND } x \in B$, then apply (a) with $P$ standing for $x \in A$ and $Q$ for $x \in B$.

## Solution

(a) By distributivity of OR over AND,
$$(P \land Q) \lor (P \land \lnot Q) \equiv P \land (Q \lor \lnot Q) \equiv P \land \text{true} \equiv \boxed{P}.$$
The middle step uses $Q \lor \lnot Q \equiv \text{true}$ (excluded middle).

(b) For any element $x$,
$$
\begin{aligned}
x \in (A - B) \cup (A \cap B)
&\iff (x \in A - B) \lor (x \in A \cap B) && (\text{def of } \cup)\\
&\iff (x \in A \land x \notin B) \lor (x \in A \land x \in B) && (\text{def of } -, \cap)\\
&\iff x \in A \land (x \notin B \lor x \in B) && (\text{AND distributes over OR})\\
&\iff x \in A \land \text{true} && (\text{excluded middle})\\
&\iff x \in A.
\end{aligned}
$$
The third step is exactly part (a) with $P$ standing for $x \in A$ and $Q$ for $x \in B$. Since the chain shows $x \in (A - B) \cup (A \cap B) \iff x \in A$ for every $x$, the two sets are equal.

## Rubric Notes

(No rubric exists for this unit.)
