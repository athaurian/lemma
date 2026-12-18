---
id: "dm1-notes-mcs-mit-c0303-q038"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 38
question_label: "8.38"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 340-341 / book pp. 332-333)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Forming a pair $(a, b)$ of items $a$ and $b$ is a mathematical operation that we can safely take for granted. But when we're trying to show how all of mathematics can be reduced to set theory, we need a way to represent the pair $(a, b)$ as a set.

(a) Explain why representing $(a, b)$ by $\{a, b\}$ won't work.

(b) Explain why representing $(a, b)$ by $\{a, \{b\}\}$ won't work either. Hint: What pair does $\{\{1\}, \{2\}\}$ represent?

(c) Define
$$\operatorname{pair}(a, b) := \{a, \{a, b\}\}.$$
Explain why representing $(a, b)$ as $\operatorname{pair}(a, b)$ uniquely determines $a$ and $b$. Hint: Sets can't be indirect members of themselves: $a \in a$ never holds for any set $a$, and neither can $a \in b \in a$ hold for any $b$.

## Hint

A representation must let you recover both coordinates from the set alone.

## Solution

(a) The set $\{a, b\}$ is unordered: $\{a, b\} = \{b, a\}$. So for $a \ne b$ the same set would represent $(a, b)$ and $(b, a)$. It also collapses when $a = b$, giving $\{a, b\} = \{a\}$ for both $(a, a)$ and $(a, b)$ with $b = a$.

(b) The set $\{a, \{b\}\}$ is ambiguous. Consider $\{\{1\}, \{2\}\}$. On one reading $a = \{1\}$ and $\{b\} = \{2\}$, so $b = 2$ and the pair is $(\{1\}, 2)$. On another reading $a = \{2\}$ and $\{b\} = \{1\}$, so $b = 1$ and the pair is $(\{2\}, 1)$. Different pairs have the same representation.

(c) Suppose $\operatorname{pair}(a, b) = \operatorname{pair}(a', b')$, that is,
$$\{a, \{a, b\}\} = \{a', \{a', b'\}\}.$$
If $a = a'$, then $\{a, b\} = \{a', b'\}$ as the other elements of the two sets, so $b = b'$.

Otherwise $a \ne a'$. Since $a$ is an element of the left set, it equals one of the elements of the right set. It cannot equal $a'$, so $a = \{a', b'\}$. Similarly $a'$ is an element of the right set, so $a' = a$ or $a' = \{a, b\}$. Since $a \ne a'$, we get $a' = \{a, b\}$. Combined with $a = \{a', b'\}$ this gives
$$a' \in a \quad \text{and} \quad a \in a',$$
that is, $a \in a' \in a$. Foundation forbids such a cycle (Problem 8.40). So this case cannot occur.

Therefore $a = a'$ and $b = b'$, and $\operatorname{pair}(a, b)$ determines both coordinates uniquely.
