---
id: "dm1-notes-mcs-mit-c0303-q034"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 34
question_label: "8.34"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 338 / book p. 330)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For any sets $A$ and $B$, let $[A \to B]$ be the set of total functions from $A$ to $B$. Prove that if $A$ is not empty and $B$ has more than one element, then $A \mathrel{\text{strict}} [A \to B]$.

Hint: Suppose that $\varphi$ is a function from $A$ to $[A \to B]$ mapping each element $a \in A$ to a function $\varphi_a: A \to B$. Suppose $b, c \in B$ and $b \ne c$. Then define
$$\operatorname{diag}(a) := \begin{cases} c & \varphi_a(a) = b, \\ b & \text{otherwise.} \end{cases}$$

## Hint

Build a function $\operatorname{diag}: A \to B$ that differs from $\varphi_a$ at the argument $a$ for every $a$.

## Solution

To show $A \mathrel{\text{strict}} [A \to B]$, we show that no total function $\varphi: A \to [A \to B]$ is surjective.

Let $\varphi: A \to [A \to B]$ be total. Write $\varphi_a := \varphi(a)$, so $\varphi_a: A \to B$. Fix two distinct elements $b, c \in B$, possible because $B$ has more than one element, and define
$$\operatorname{diag}(a) := \begin{cases} c & \varphi_a(a) = b, \\ b & \text{otherwise.} \end{cases}$$
This is a total function $\operatorname{diag}: A \to B$, so $\operatorname{diag} \in [A \to B]$.

For every $a \in A$, the value $\operatorname{diag}(a)$ differs from $\varphi_a(a)$: it is $c$ when $\varphi_a(a) = b$, and $b$ when $\varphi_a(a) \ne b$. So $\operatorname{diag} \ne \varphi_a$ for every $a$, and $\operatorname{diag}$ is not in the range of $\varphi$.

Therefore no total function from $A$ to $[A \to B]$ is surjective, that is, $A \mathrel{\text{strict}} [A \to B]$.
