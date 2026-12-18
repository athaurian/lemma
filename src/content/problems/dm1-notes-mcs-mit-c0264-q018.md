---
id: "dm1-notes-mcs-mit-c0264-q018"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 18
question_label: "7.18"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 276 / book p. 268)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: definition
    label: Definition 7.2.1
    source: md_01/refs/mcs_mit.pdf
    page: 230
    excerpt: "Definition 7.2.1. Recursively define the set RecMatch of strings as follows: \x0F Base case: \x15 2 RecMatch. \x0F Constructor case: If s; t 2 RecMatch, then"

---

## Problem

Let RecMatch be the set of strings of matched brackets of Definition 7.2.1.

Prove that RecMatch is closed under string concatenation. Namely, if $s$ and $t$ are strings in RecMatch, then $s \cdot t \in \text{RecMatch}$.

## Hint

Induct on the definition of $s$. In the constructor case $s = [u]v$, apply the induction hypothesis to the tail $vt$.

## Solution

Recall Definition 7.2.1: $\lambda \in \text{RecMatch}$, and if $s, t \in \text{RecMatch}$ then $[s]t \in \text{RecMatch}$.

Fix $t \in \text{RecMatch}$ and prove $P(s) :\iff s \cdot t \in \text{RecMatch}$ by structural induction on $s$.

Base case: $s = \lambda$. Then $s \cdot t = t \in \text{RecMatch}$.

Constructor case: $s = [u]v$ with $u, v \in \text{RecMatch}$. Then
$$s \cdot t = [u]v \cdot t = [u](v \cdot t).$$
By the induction hypothesis $v \cdot t \in \text{RecMatch}$, so $[u](v \cdot t) \in \text{RecMatch}$ by the constructor case of RecMatch.

By structural induction, $s \cdot t \in \text{RecMatch}$ for all $s, t \in \text{RecMatch}$.
