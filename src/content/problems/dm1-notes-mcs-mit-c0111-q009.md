---
id: "dm1-notes-mcs-mit-c0111-q009"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 9
question_label: "4.9"
points: null
language: "en"
topics:
  - "sets"
  - "strong-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 129)"
rubric_files: []
references:
  - kind: problem
    id: dm1-notes-mcs-mit-c0111-q004
has_diagram: false
has_illegible: false
---

## Problem

Union distributes over the intersection of two sets:
$$
A \cup (B \cap C) = (A \cup B) \cap (A \cup C) \tag{4.11}
$$
(see Problem 4.4).

Use (4.11) and the Well Ordering Principle to prove the Distributive Law of union over the intersection of $n$ sets:
$$
A \cup (B_1 \cap \cdots \cap B_{n-1} \cap B_n) = (A \cup B_1) \cap \cdots \cap (A \cup B_{n-1}) \cap (A \cup B_n) \tag{4.12}
$$

Extending formulas to an arbitrary number of terms is a common (if mundane) application of the WOP.

## Hint

Assume the set of positive integers $n$ for which (4.12) fails is nonempty and let $n$ be its smallest element. Since $n \ne 1$, the formula holds for $n - 1$, and (4.11) with $C = B_n$ takes the step from $n - 1$ to $n$.

## Solution

For $n \ge 1$ let $S(n)$ be the statement (4.12). Note $S(1)$ says $A \cup B_1 = A \cup B_1$, which is true.

Assume for contradiction that the set $F = \{n \ge 1 \mid S(n) \text{ is false}\}$ is nonempty. By the Well Ordering Principle it has a smallest element $n_0$. Since $S(1)$ holds, $n_0 \ge 2$, so $n_0 - 1 \ge 1$ and $S(n_0 - 1)$ is true by minimality. Write $B_1 \cap \cdots \cap B_{n_0} = (B_1 \cap \cdots \cap B_{n_0-1}) \cap B_{n_0}$. Then
$$
\begin{aligned}
A \cup (B_1 \cap \cdots \cap B_{n_0})
&= A \cup \bigl((B_1 \cap \cdots \cap B_{n_0-1}) \cap B_{n_0}\bigr)\\
&= \bigl(A \cup (B_1 \cap \cdots \cap B_{n_0-1})\bigr) \cap (A \cup B_{n_0}) && (\text{by } (4.11))\\
&= \bigl((A \cup B_1) \cap \cdots \cap (A \cup B_{n_0-1})\bigr) \cap (A \cup B_{n_0}) && (\text{by } S(n_0 - 1)),
\end{aligned}
$$
which is exactly $S(n_0)$, a contradiction. Hence $F$ is empty and (4.12) holds for every $n \ge 1$.

## Rubric Notes

(No rubric exists for this unit.)
