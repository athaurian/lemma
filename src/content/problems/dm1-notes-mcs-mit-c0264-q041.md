---
id: "dm1-notes-mcs-mit-c0264-q041"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 41
question_label: "7.41"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "sets"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 299 / book p. 291)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Definition. Define the sharing binary trees SharTr recursively:

Base case: ($T \in \text{Leaves}$). $T \in \text{SharTr}$.

Constructor case: ($T \in \text{Branching}$). If $\mathrm{left}(T), \mathrm{right}(T) \in \text{SharTr}$, then $T$ is in SharTr.

(a) Prove $\mathrm{size}(T)$ is finite for every $T \in \text{SharTr}$.

(b) Give an example of a finite $T \in \text{BBTr}$ that has an infinite path.

(c) Prove that for all $T \in \text{BBTr}$
$$T \in \text{SharTr} \longrightarrow T \text{ has no infinite path}.$$

(d) Give an example of a tree $T_3 \in \text{BBTr}$ with three branching subtrees and one leaf.

(e) Prove that
Lemma. If $T \in \text{SharTr}$, then
$$|\mathrm{leaves}(T)| \le 1 + |\mathrm{internal}(T)|.$$
Hint: Show that for every $T \in \text{SharTr}$, there is a recursive tree $R \in \text{RecTr}$ with the same number of internal subtrees and at least as many leaves.

## Hint

(a) and (c) are structural inductions. (b) Use a circular tree: a branching node that is its own subtree. (d) Use sharing: let one leaf be reachable twice. (e) Build $R$ from $T$ by keeping each internal subtree once and duplicating shared leaves as fresh leaves, so that the two branches of every node are disjoint.

## Solution

(a) Structural induction. Base: a leaf has $\mathrm{Subtrs}(T) = \{T\}$, size 1. Constructor: $T$ is branching with $L, R \in \text{SharTr}$; by the induction hypothesis their sizes are finite, and $\mathrm{Subtrs}(T) = \{T\} \cup \mathrm{Subtrs}(L) \cup \mathrm{Subtrs}(R)$ is a union of three finite sets.

(b) Choose $\text{BBTr}$ to contain a tree $T$ with $\mathrm{left}(T) = T$ and $\mathrm{right}(T) = T$ (this is allowed: BBTr is any set with the selector functions). Then $T$ is a single finite object, but $T, T, T, \dots$ is an infinite path.

(c) Structural induction on $T \in \text{SharTr}$. Base: a leaf has no branching subtree, so no infinite path. Constructor: if $T$ had an infinite path $\dots, f_1, f_0$, then $\dots, f_1$ would be an infinite path in $f_0(T)$, which is either $\mathrm{left}(T)$ or $\mathrm{right}(T)$, contradicting the induction hypothesis.

(d) Take $\text{BBTr} = \{0,1,2,3\}$ with $\mathrm{left}(0) = 1$, $\mathrm{right}(0) = 2$, $\mathrm{left}(1) = \mathrm{right}(1) = 3$, $\mathrm{left}(2) = \mathrm{right}(2) = 3$, and $3$ a leaf. Then $\mathrm{Subtrs}(0) = \{0,1,2,3\}$, with branching subtrees $0,1,2$ and one leaf $3$.

(e) Construct $R$ as follows: its internal nodes are the internal subtrees of $T$, each kept once, with the tree structure inherited from $T$; whenever two branches of a node would lead to the same subtree, one of them is replaced by a fresh leaf. Then $R$ is a recursive tree: every internal subtree of $T$ appears exactly once, and two distinct branches have disjoint subtree sets by construction. Moreover $|\mathrm{internal}(R)| = |\mathrm{internal}(T)|$, and every leaf of $T$ appears in $R$ (a leaf that was shared is still reachable through one of its parents), so $|\mathrm{leaves}(R)| \ge |\mathrm{leaves}(T)|$. By part (b) of Problem 7.39, $|\mathrm{leaves}(R)| = 1 + |\mathrm{internal}(R)|$. Hence
$$|\mathrm{leaves}(T)| \le |\mathrm{leaves}(R)| = 1 + |\mathrm{internal}(R)| = 1 + |\mathrm{internal}(T)|.$$
