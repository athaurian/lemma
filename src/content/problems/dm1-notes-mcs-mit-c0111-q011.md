---
id: "dm1-notes-mcs-mit-c0111-q011"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 11
question_label: "4.11"
points: null
language: "en"
topics:
  - "sets"
  - "propositional-logic"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0111-q011.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 130)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

You've seen how certain set identities follow from corresponding propositional equivalences. For example, you proved by a chain of iff's that
$$
(A - B) \cup (A \cap B) = A
$$
using the fact that the propositional formula $(P \text{ AND } Q) \text{ OR } (P \text{ AND } \overline{Q})$ is equivalent to $P$.

State a similar propositional equivalence that would justify the key step in a proof for the following set equality organized as a chain of iff's:
$$
\overline{A - B} = \overline{A} - \overline{C} \cup (B \cap C) \cup \overline{A} \cup B \cap \overline{C} \tag{4.13}
$$
(You are not being asked to write out an iff-proof of the equality or to write out a proof of the propositional equivalence. Just state the equivalence.)

## Hint

Reading $\overline{A - B}$ as $\text{NOT}(P \text{ AND } \text{NOT } Q)$ and the right-hand side as $(\text{NOT } P \text{ AND } R) \text{ OR } (Q \text{ AND } R) \text{ OR } \text{NOT } P \text{ OR } (Q \text{ AND } \text{NOT } R)$, both sides simplify to $\text{NOT } P \text{ OR } Q$.

## Solution

Let $P$ stand for $x \in A$, $Q$ for $x \in B$ and $R$ for $x \in C$. A key-step equivalence that justifies (4.13) is
$$
\boxed{(\lnot P \land R) \lor (Q \land R) \lor \lnot P \lor (Q \land \lnot R) \equiv \lnot P \lor Q}.
$$
It holds because
$$
\begin{aligned}
(\lnot P \land R) \lor (Q \land R) \lor \lnot P \lor (Q \land \lnot R)
&\equiv \lnot P \lor (Q \land R) \lor (Q \land \lnot R) && (\text{absorption: } \lnot P \lor (\lnot P \land R) \equiv \lnot P)\\
&\equiv \lnot P \lor \bigl(Q \land (R \lor \lnot R)\bigr) && (\text{distributivity})\\
&\equiv \lnot P \lor Q && (\text{excluded middle}).
\end{aligned}
$$
The left-hand side of (4.13) translates to $\text{NOT}(P \land \text{NOT } Q) \equiv \lnot P \lor Q$, the same formula, so the equivalence is exactly what the chain of iff's needs at that step.

## Rubric Notes

(No rubric exists for this unit.)
