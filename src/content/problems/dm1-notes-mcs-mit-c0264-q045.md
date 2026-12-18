---
id: "dm1-notes-mcs-mit-c0264-q045"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 45
question_label: "7.45"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 301 / book p. 293)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The isomorphism relation between recursive trees $T, U \in \text{RecTr}$ is defined recursively

Base case: ($T \in \text{Leaves}$). $T$ is isomorphic to $U$ iff $U$ is a leaf.

Constructor case: ($T \in \text{Branching}$). $T$ is isomorphic to $U$ iff
$$U \in \text{Branching AND left}(U) \text{ is isomorphic to left}(T) \text{ AND right}(U) \text{ is isomorphic to right}(T).$$

(a) Prove that if $T$ and $U$ are isomorphic, then $\mathrm{size}(T) = \mathrm{size}(U)$.

(b) Show that if $T$ and $U$ are isomorphic search trees for the same set of values, that is, $\mathrm{nums}(T) = \mathrm{nums}(U)$, then $\mathrm{num}(T) = \mathrm{num}(U)$.
Hint: By definition of isomorphism and search tree. No induction needed.

## Hint

(a) Structural induction on the definition of isomorphism: $\mathrm{Subtrs}(T) = \{T\} \cup \mathrm{Subtrs}(\mathrm{left}(T)) \cup \mathrm{Subtrs}(\mathrm{right}(T))$ with disjoint unions for recursive trees. (b) In a search tree, the root label is determined by its in-order position.

## Solution

(a) Structural induction on the isomorphism definition.
Base case: $T$ and $U$ are leaves. Then $\mathrm{size}(T) = |\{T\}| = 1 = |\{U\}| = \mathrm{size}(U)$.
Constructor case: $T$ and $U$ are branching, $\mathrm{left}(T) \cong \mathrm{left}(U)$ and $\mathrm{right}(T) \cong \mathrm{right}(U)$. By the induction hypothesis their sizes agree. For recursive trees the unions in
$$\mathrm{Subtrs}(T) = \{T\} \cup \mathrm{Subtrs}(\mathrm{left}(T)) \cup \mathrm{Subtrs}(\mathrm{right}(T))$$
are disjoint, so
$$\mathrm{size}(T) = 1 + \mathrm{size}(\mathrm{left}(T)) + \mathrm{size}(\mathrm{right}(T)) = 1 + \mathrm{size}(\mathrm{left}(U)) + \mathrm{size}(\mathrm{right}(U)) = \mathrm{size}(U).$$

(b) In a search tree, in-order traversal lists the labels in increasing order (see Problem 7.42). In-order visits the left subtree, then the root, then the right subtree, so the root of $T$ is the $(\mathrm{size}(\mathrm{left}(T)) + 1)$-th smallest label of $\mathrm{nums}(T)$. Isomorphism gives $\mathrm{size}(\mathrm{left}(U)) = \mathrm{size}(\mathrm{left}(T))$ by part (a), and the label sets are equal, so $\mathrm{num}(U)$ is the same $(\mathrm{size}(\mathrm{left}(T)) + 1)$-th smallest label of $\mathrm{nums}(T)$. Hence $\mathrm{num}(T) = \mathrm{num}(U)$.
