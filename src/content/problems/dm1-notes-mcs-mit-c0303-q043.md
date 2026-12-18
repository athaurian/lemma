---
id: "dm1-notes-mcs-mit-c0303-q043"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 43
question_label: "8.43"
points: null
language: "en"
topics:
  - "sets"
  - "predicate-logic"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 344 / book p. 336)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: section
    label: Section 8.3.2
    source: md_01/refs/mcs_mit.pdf
    page: 344
  - kind: problem
    label: problem 8.38
    id: dm1-notes-mcs-mit-c0303-q038

---

## Problem

(a) Explain how to write a formula $\text{Members}(p, a, b)$ of set theory[^15] that means $p = \{a, b\}$.

Hint: Say that everything in $p$ is either $a$ or $b$. It's OK to use subformulas of the form "$x = y$," since we can regard "$x = y$" as an abbreviation for a genuine set theory formula.

A pair $(a, b)$ is simply a sequence of length two whose first item is $a$ and whose second is $b$. Sequences are a basic mathematical data type we take for granted, but when we're trying to show how all of mathematics can be reduced to set theory, we need a way to represent the ordered pair $(a, b)$ as a set. One way that will work[^16] is to represent $(a, b)$ as
$$\operatorname{pair}(a, b) := \{a, \{a, b\}\}.$$

(b) Explain how to write a formula $\text{Pair}(p, a, b)$, of set theory[^17] that means $p = \operatorname{pair}(a, b)$.

Hint: Now it's OK to use subformulas of the form "$\text{Members}(p, a, b)$."

(c) Explain how to write a formula $\text{Second}(p, b)$, of set theory that means $p$ is a pair whose second item is $b$.

[^15]: See Section 8.3.2.

[^16]: Some similar ways that don't work are described in problem 8.38.

[^17]: See Section 8.3.2.

## Hint

$\operatorname{pair}(a,b) = \{a, \{a,b\}\}$ has two members: $a$ itself and the set $\{a,b\}$. For (c), existentially quantify the first coordinate.

## Solution

(a) Write
$$\text{Members}(p, a, b) := \boxed{a \in p \wedge b \in p \wedge \forall x: \left( x \in p \implies (x = a \vee x = b) \right)}.$$
Equivalently, $\forall x: (x \in p \iff (x = a \vee x = b))$. This says exactly $p = \{a, b\}$.

(b) Write
$$\text{Pair}(p, a, b) := \boxed{\exists q: \left( \text{Members}(q, a, b) \wedge \text{Members}(p, a, q) \right)}.$$
Here $q$ is the set $\{a, b\}$ and $p$ is $\{a, q\} = \{a, \{a, b\}\} = \operatorname{pair}(a, b)$.

(c) Write
$$\text{Second}(p, b) := \boxed{\exists a: \text{Pair}(p, a, b)}.$$
This says that $p = \operatorname{pair}(a, b)$ for some $a$. Part (c) of Problem 8.38 shows that the pair representation determines both coordinates uniquely, so the second item is exactly $b$.
