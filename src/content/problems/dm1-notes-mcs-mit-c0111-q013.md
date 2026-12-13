---
id: "dm1-notes-mcs-mit-c0111-q013"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 13
question_label: "4.13"
points: null
language: "en"
topics:
  - "sets"
  - "propositional-logic"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0111-q013.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 131)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The set equation
$$\overline{A \cap B} = \overline{A} \cup \overline{B}$$
follows from a certain equivalence between propositional formulas.

(a) What is the equivalence?

(b) Show how to derive the equation from this equivalence.

## Hint

Translate membership in $\overline{A \cap B}$ and in $\overline{A} \cup \overline{B}$ into propositional formulas with $P$ meaning $x \in A$ and $Q$ meaning $x \in B$.

## Solution

(a) The equivalence is De Morgan's Law for propositions:
$$\boxed{\lnot(P \land Q) \equiv \lnot P \lor \lnot Q}.$$

(b) Let $x$ be any element of the domain of discourse, and let $P$ be the proposition $x \in A$ and $Q$ the proposition $x \in B$. Then
$$
\begin{aligned}
x \in \overline{A \cap B}
&\iff \lnot(x \in A \cap B) && (\text{def of complement})\\
&\iff \lnot(P \land Q) && (\text{def of } \cap)\\
&\iff \lnot P \lor \lnot Q && (\text{De Morgan})\\
&\iff (x \in \overline{A}) \lor (x \in \overline{B}) && (\text{def of complement})\\
&\iff x \in \overline{A} \cup \overline{B}. && (\text{def of } \cup)
\end{aligned}
$$
The chain holds for every $x$, so the two sets are equal.

## Rubric Notes

(No rubric exists for this unit.)
