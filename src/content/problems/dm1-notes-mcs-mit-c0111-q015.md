---
id: "dm1-notes-mcs-mit-c0111-q015"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 15
question_label: "4.15"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 131-132)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) Give a simple example where the following result fails, and briefly explain why:

False Theorem. For sets $A$, $B$, $C$ and $D$, let
$$L \triangleq (A \cup B) \times (C \cup D),$$
$$R \triangleq (A \times C) \cup (B \times D).$$
Then $L = R$.

(b) Identify the mistake in the following proof of the False Theorem.

Bogus proof. Since $L$ and $R$ are both sets of pairs, it's sufficient to prove that $(x, y) \in L \to (x, y) \in R$ for all $x, y$.

The proof will be a chain of iff implications:
$$
\begin{aligned}
&(x, y) \in R\\
\text{iff } &(x, y) \in (A \times C) \cup (B \times D)\\
\text{iff } &(x, y) \in A \times C, \text{ or } (x, y) \in B \times D\\
\text{iff } &(x \in A \text{ and } y \in C) \text{ or else } (x \in B \text{ and } y \in D)\\
\text{iff } &\text{either } x \in A \text{ or } x \in B, \text{ and either } y \in C \text{ or } y \in D\\
\text{iff } &x \in A \cup B \text{ and } y \in C \cup D\\
\text{iff } &(x, y) \in L.
\end{aligned}
$$

(c) Fix the proof to show that $R \subseteq L$.

## Hint

Try $A = C = \{1\}$ and $B = D = \{2\}$. In the bogus chain, compare the line "(x in A and y in C) or (x in B and y in D)" with the next line: the next line is weaker, so that step is an implication, not an equivalence.

## Solution

(a) Take $A = C = \{1\}$ and $B = D = \{2\}$. Then
$$L = (\{1\} \cup \{2\}) \times (\{1\} \cup \{2\}) = \{(1,1), (1,2), (2,1), (2,2)\},$$
while
$$R = (\{1\} \times \{1\}) \cup (\{2\} \times \{2\}) = \{(1,1), (2,2)\}.$$
So $L \ne R$. The reason is that a pair in $L$ may mix the parts: $(1,2)$ has its first coordinate from $A$ and its second from $D$.

(b) The mistake is the step from
$$(x \in A \text{ and } y \in C) \text{ or } (x \in B \text{ and } y \in D)$$
to
$$\text{either } x \in A \text{ or } x \in B, \text{ and either } y \in C \text{ or } y \in D.$$
The second formula follows from the first (it is weaker), but it does not imply the first: with $x \in A$, $y \in D$ the second is true while the first is false. So this step is only an implication, and the chain proves $R \to L$ rather than $R$ iff $L$. Moreover, the chain starts at $R$ and ends at $L$, which is the opposite of the direction announced at the beginning.

(c) To show $R \subseteq L$, let $(x, y) \in R$. Then $(x, y) \in A \times C$ or $(x, y) \in B \times D$. In the first case $x \in A$ and $y \in C$, in the second $x \in B$ and $y \in D$. In both cases $x \in A \cup B$ and $y \in C \cup D$, hence $(x, y) \in (A \cup B) \times (C \cup D) = L$. So $R \subseteq L$.

## Rubric Notes

(No rubric exists for this unit.)
