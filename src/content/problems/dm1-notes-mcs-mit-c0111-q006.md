---
id: "dm1-notes-mcs-mit-c0111-q006"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 6
question_label: "4.6"
points: null
language: "en"
topics:
  - "sets"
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

Powerset Properties.

Let $A$ and $B$ be sets.

(a) Prove that
$$\operatorname{pow}(A \cap B) = \operatorname{pow}(A) \cap \operatorname{pow}(B).$$

(b) Prove that
$$(\operatorname{pow}(A) \cup \operatorname{pow}(B)) \subseteq \operatorname{pow}(A \cup B),$$
with equality holding iff one of $A$ or $B$ is a subset of the other.

## Hint

For (a), an element of either side is a set $X$, and $X \in \operatorname{pow}(A \cap B)$ iff $X \subseteq A \cap B$ iff $X \subseteq A$ and $X \subseteq B$. For (b), $X \subseteq A$ or $X \subseteq B$ implies $X \subseteq A \cup B$. For the equality direction, test the set $A \cup B$ itself.

## Solution

(a) For any set $X$,
$$
\begin{aligned}
X \in \operatorname{pow}(A \cap B)
&\iff X \subseteq A \cap B && (\text{def of power set})\\
&\iff X \subseteq A \text{ and } X \subseteq B && (\text{def of } \cap)\\
&\iff X \in \operatorname{pow}(A) \text{ and } X \in \operatorname{pow}(B) && (\text{def of power set})\\
&\iff X \in \operatorname{pow}(A) \cap \operatorname{pow}(B). && (\text{def of } \cap)
\end{aligned}
$$
Hence the two sets have the same elements.

(b) If $X \in \operatorname{pow}(A) \cup \operatorname{pow}(B)$, then $X \subseteq A$ or $X \subseteq B$. In either case $X \subseteq A \cup B$, so $X \in \operatorname{pow}(A \cup B)$. This proves the inclusion.

For the equality claim:

$(\Leftarrow)$ Suppose $A \subseteq B$. Then $A \cup B = B$, so $\operatorname{pow}(A \cup B) = \operatorname{pow}(B) \subseteq \operatorname{pow}(A) \cup \operatorname{pow}(B)$, and with the inclusion above the two sets are equal. The case $B \subseteq A$ is symmetric.

$(\Rightarrow)$ Suppose $\operatorname{pow}(A) \cup \operatorname{pow}(B) = \operatorname{pow}(A \cup B)$. The set $A \cup B$ is an element of $\operatorname{pow}(A \cup B)$, hence of $\operatorname{pow}(A) \cup \operatorname{pow}(B)$. So $A \cup B \subseteq A$ or $A \cup B \subseteq B$. In the first case $B \subseteq A$, in the second $A \subseteq B$. So one of the two sets is a subset of the other.

## Rubric Notes

(No rubric exists for this unit.)
