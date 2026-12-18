---
id: "dm1-notes-mcs-mit-c0303-q021"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 21
question_label: "8.21"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 333-334 / book pp. 325-326)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: theorem
    label: Theorem 8.1.12
    source: md_01/refs/mcs_mit.pdf

---

## Problem

Cantor's Powerset Theorem 8.1.12 implies that for any set $A$, no total function $g: A \to \operatorname{pow}(A)$ is a surjection. In particular, the theorem is proved by showing that the "diagonal" set
$$A_g := \{a \in A \mid a \notin g(a)\}$$
is an element of $\operatorname{pow}(A)$ that is not in the range of $g$, because for every $a \in A$ it differs at the element $a$ from the set $g(a)$ in the range of $g$.

But there's no need to stick to the diagonal. If $p: A \to A$ is some total function, we can differ from $g(a)$ at $p(a)$ instead of "on the diagonal" at $a$. That is, define
$$A_{g;p} := \{p(a) \mid a \in A \text{ AND } p(a) \notin g(a)\}.$$
So $A_{g;p}$ is an element of $\operatorname{pow}(A)$, and

> False Claim. $A_{g;p}$ is not in the range of $g$,

because for every $a \in A$, the set $A_{g;p}$ differs at the element $p(a)$ from the set $g(a)$ in the range of $g$.

(a) Show that the claim is false by letting $A$ be $\{0,1\}$, and $g(n) = \{n\}$ and $p(n) = 0$ for all $n \in \mathbb{N}$.

(b) Identify the mistake in the argument above and show that it is fixed by requiring that $p$ be an injection.

## Hint

With $p$ not injective, two different elements $a$ and $a'$ can share the value $p(a) = p(a')$, so the membership of $p(a)$ in $A_{g;p}$ may be decided by $a'$ rather than by $a$.

## Solution

(a) Take $A = \{0,1\}$, $g(0) = \{0\}$, $g(1) = \{1\}$, and $p(0) = p(1) = 0$. Then
$$A_{g;p} = \{p(a) : a \in \{0,1\},\ p(a) \notin g(a)\}.$$
For $a = 0$, $p(0) = 0 \in \{0\} = g(0)$, so $a = 0$ contributes nothing. For $a = 1$, $p(1) = 0 \notin \{1\} = g(1)$, so $a = 1$ contributes $0$. Hence $A_{g;p} = \{0\} = g(0)$, which is in the range of $g$. The claim is false.

(b) The argument asserts that $A_{g;p}$ differs at $p(a)$ from $g(a)$ for every $a$. The example shows the flaw. At $a = 0$ we have $p(0) = 0 \in g(0)$, yet $0 \in A_{g;p}$ because the element $a' = 1$ satisfies $p(1) = 0 \notin g(1)$. The element $p(a)$ decides the membership for the whole fiber $p^{-1}(p(a))$, not just for $a$.

If $p$ is injective, each value $p(a)$ has exactly one preimage, namely $a$. Then
$$p(a) \in A_{g;p} \iff \exists a' \in A: p(a') = p(a) \text{ and } p(a') \notin g(a') \iff p(a) \notin g(a).$$
So $A_{g;p}$ differs from $g(a)$ exactly at $p(a)$ for every $a$, and $A_{g;p}$ is not in the range of $g$. The argument is fixed.
