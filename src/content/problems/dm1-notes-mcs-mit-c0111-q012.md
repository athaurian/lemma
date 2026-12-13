---
id: "dm1-notes-mcs-mit-c0111-q012"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 12
question_label: "4.12"
points: null
language: "en"
topics:
  - "sets"
  - "propositional-logic"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0111-q012.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 130-131)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

You've seen how certain set identities follow from corresponding propositional equivalences. For example, you proved by a chain of iff's that
$$(A - B) \cup (A \cap B) = A$$
using the fact that the propositional formula $(P \text{ AND } Q) \text{ OR } (P \text{ AND } \overline{Q})$ is equivalent to $P$.

State a similar propositional equivalence that would justify the key step in a proof for the following set equality organized as a chain of iff's:
$$\overline{A \cap B \cap C} = \overline{A} \cup (\overline{B} - \overline{A}) \cup \overline{C}$$
(You are not being asked to write out an iff-proof of the equality or to write out a proof of the propositional equivalence. Just state the equivalence.)

## Hint

With $P, Q, R$ standing for $x \in A, x \in B, x \in C$, the two sides read $\text{NOT}(P \text{ AND } Q \text{ AND } R)$ and $\text{NOT } P \text{ OR } (\text{NOT } Q \text{ AND } P) \text{ OR } \text{NOT } R$. Simplify the second using distributivity.

## Solution

Let $P$ stand for $x \in A$, $Q$ for $x \in B$ and $R$ for $x \in C$. A key-step equivalence that justifies the chain is
$$\boxed{\lnot(P \land Q \land R) \equiv \lnot P \lor (\lnot Q \land P) \lor \lnot R}.$$
It holds because
$$
\begin{aligned}
\lnot P \lor (\lnot Q \land P) \lor \lnot R
&\equiv \bigl((\lnot P \lor \lnot Q) \land (\lnot P \lor P)\bigr) \lor \lnot R && (\text{distributivity})\\
&\equiv (\lnot P \lor \lnot Q) \lor \lnot R && (\text{excluded middle})\\
&\equiv \lnot(P \land Q \land R) && (\text{De Morgan}).
\end{aligned}
$$
The left-hand side of the set equality translates to $\lnot(P \land Q \land R)$, and the right-hand side to $\lnot P \lor (\lnot Q \land P) \lor \lnot R$, so the equivalence is exactly the key step.

## Rubric Notes

(No rubric exists for this unit.)
