---
id: "dm1-notes-mcs-mit-c0264-q009"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 9
question_label: "7.9"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 271 / book p. 263)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Definition. Define the number $\#_c(s)$ of occurrences of the character $c \in A$ in the string $s$ recursively on the definition of $s \in A^{*}$:

base case: $\#_c(\lambda) := 0$.

constructor case:
$$
\#_c(\langle a, s\rangle) :=
\begin{cases}
\#_c(s) & \text{if } a \ne c, \\
1 + \#_c(s) & \text{if } a = c.
\end{cases}
$$

Prove by structural induction that for all $s, t \in A^{*}$ and $c \in A$
$$\#_c(s \cdot t) = \#_c(s) + \#_c(t).$$

## Hint

Induct on $s$. In the constructor case the leading character $a$ is counted once in $\#_c(\langle a, s\rangle \cdot t)$ and once in $\#_c(\langle a, s\rangle)$, while the induction hypothesis handles the occurrences in $s \cdot t$.

## Solution

Fix $t \in A^{*}$ and $c \in A$. Prove $P(s) :\iff \#_c(s \cdot t) = \#_c(s) + \#_c(t)$ by structural induction on $s$.

Base case: $s = \lambda$. Then $\#_c(\lambda \cdot t) = \#_c(t) = 0 + \#_c(t) = \#_c(\lambda) + \#_c(t)$.

Constructor case: $s = \langle a, s'\rangle$. By the definition of concatenation $\langle a, s'\rangle \cdot t = \langle a, s' \cdot t\rangle$, so the constructor case of the definition of $\#_c$ gives
$$\#_c(\langle a, s'\rangle \cdot t) = \#_c(\langle a, s' \cdot t\rangle) = \#_c(s' \cdot t) + [a = c],$$
where $[a = c]$ is $1$ if $a = c$ and $0$ otherwise. By the induction hypothesis $\#_c(s' \cdot t) = \#_c(s') + \#_c(t)$, hence
$$\#_c(\langle a, s'\rangle \cdot t) = \big(\#_c(s') + [a = c]\big) + \#_c(t) = \#_c(\langle a, s'\rangle) + \#_c(t).$$

By structural induction the identity holds for all $s, t \in A^{*}$ and $c \in A$.
