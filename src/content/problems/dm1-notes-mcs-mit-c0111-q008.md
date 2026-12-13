---
id: "dm1-notes-mcs-mit-c0111-q008"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 8
question_label: "4.8"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 129)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: section
    label: Section 4.1.5
    source: md_01/refs/mcs_mit.pdf
    page: 129

---

## Problem

Let $A$, $B$ and $C$ be sets. Prove that
$$
A \cup B \cup C = (A - B) \cup (B - C) \cup (C - A) \cup (A \cap B \cap C) \tag{4.10}
$$
using a chain of IFF's as Section 4.1.5.

## Hint

Write $P$ for $x \in A$, $Q$ for $x \in B$ and $R$ for $x \in C$. The right-hand side becomes $(P \land \lnot Q) \lor (Q \land \lnot R) \lor (R \land \lnot P) \lor (P \land Q \land R)$, the left-hand side $P \lor Q \lor R$. Consider the cases "not all of $P, Q, R$ equal" and "all equal".

## Solution

Let $x$ be arbitrary, and set $P \equiv x \in A$, $Q \equiv x \in B$, $R \equiv x \in C$. Then
$$
\begin{aligned}
x \in A \cup B \cup C &\iff P \lor Q \lor R,\\
x \in (A - B) \cup (B - C) \cup (C - A) \cup (A \cap B \cap C)
&\iff (P \land \lnot Q) \lor (Q \land \lnot R) \lor (R \land \lnot P) \lor (P \land Q \land R).
\end{aligned}
$$
I show the two propositional formulas are equivalent.

If $P, Q, R$ are not all equal, then some two of them in the cyclic order $P, Q, R, P$ differ, so one of $P \land \lnot Q$, $Q \land \lnot R$, $R \land \lnot P$ is true, and the right-hand formula is true. Also $P \lor Q \lor R$ is true because at least one of the values is true (if all were false they would be equal).

If $P = Q = R = 0$, both formulas are false. If $P = Q = R = 1$, the left formula is true and the right formula is true because of its last disjunct $P \land Q \land R$.

So the right-hand formula is true in exactly the same cases as $P \lor Q \lor R$, namely when at least one of $P, Q, R$ is true. Since this holds for every $x$, the two sets in (4.10) have the same elements.

## Rubric Notes

(No rubric exists for this unit.)
