---
id: "dm1-notes-mcs-mit-c0303-q018"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 18
question_label: "8.18"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 331 / book p. 323)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: lemma
    label: Lemma 8.1.7
    source: md_01/refs/mcs_mit.pdf
    page: 306
    excerpt: Lemma 8.1.7. Let A be a set and b … A. Then A is infinite iff A bij A [ fbg.

---

## Problem

Prove that if $A$ is an infinite set and $B$ is a countable, then
$$A \mathrel{\text{bij}} (A \cup B).$$
Hint: Since $A$ is infinite, we can find an infinite sequence $a_0, a_1, a_2, \ldots$ of distinct elements of $A$ as in the proof of Lemma 8.1.7.

## Hint

Write $C := B \setminus A$. Absorb the countable set $C$ into the infinite sequence $a_0, a_1, \ldots$ inside $A$.

## Solution

Let $C := B \setminus A$, so $A \cup B = A \cup C$ and $A \cap C = \emptyset$. The set $C$ is countable, being a subset of the countable set $B$.

Since $A$ is infinite, the proof of Lemma 8.1.7 produces an infinite sequence $a_0, a_1, a_2, \ldots$ of distinct elements of $A$. Let $D := \{a_0, a_1, a_2, \ldots\}$, a countably infinite subset of $A$.

Enumerate $C$ as $c_0, c_1, \ldots$, allowing a finite or an infinite list. The set $C \cup D$ is countably infinite, so there is a bijection $\varphi: C \cup D \to D$, for example by interleaving the two lists.

Extend $\varphi$ to a function $\psi: A \cup C \to A$ with the following rule.
$$\psi(x) := \begin{cases} \varphi(x) & x \in C \cup D, \\ x & x \in A \setminus D. \end{cases}$$
The pieces have disjoint domains and ranges, and each piece is a bijection onto $D$ or onto $A \setminus D$. So $\psi$ is a bijection $A \cup C \to A$, which proves $A \mathrel{\text{bij}} (A \cup B)$.
