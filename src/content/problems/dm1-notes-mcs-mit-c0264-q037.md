---
id: "dm1-notes-mcs-mit-c0264-q037"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 37
question_label: "7.37"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 297 / book p. 289)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose every tree $T \in \text{RecTr}$ has a numerical label $\mathrm{num}(T) \in \mathbb{R}$. The minimum value in $\min(T)$ is defined to be the smallest label among its subtrees. The function
$$\mathrm{recmin}: \text{RecTr} \to \mathbb{R}$$
is recursively defined as follows:

Base case: ($T$ is a leaf).
$$\mathrm{recmin}(T) := \mathrm{num}(T).$$

Constructor case: ($T \in \text{Branching}$)
$$\mathrm{recmin}(T) := \min\{\mathrm{num}(T), \mathrm{recmin}(\mathrm{left}(T)), \mathrm{recmin}(\mathrm{right}(T))\}.$$

Prove that
$$\mathrm{recmin}(T) = \min(T)$$
for all $T \in \text{RecTr}$.

## Hint

Induct on the definition of RecTr and use $\mathrm{Subtrs}(T) = \{T\} \cup \mathrm{Subtrs}(\mathrm{left}(T)) \cup \mathrm{Subtrs}(\mathrm{right}(T))$ for a branching tree.

## Solution

Structural induction on $T \in \text{RecTr}$.

Base case: $T$ is a leaf. Its only subtree is itself, so $\min(T) = \mathrm{num}(T) = \mathrm{recmin}(T)$.

Constructor case: $T$ is branching, with left and right subtrees in RecTr. Every subtree of $T$ is $T$ itself or a subtree of one of its children (Equation 7.27), so
$$
\min(T) = \min\{\mathrm{num}(T)\} \cup \min(\mathrm{left}(T)) \cup \min(\mathrm{right}(T))\}
= \min\{\mathrm{num}(T), \min(\mathrm{left}(T)), \min(\mathrm{right}(T))\}.
$$
By the induction hypothesis $\min(\mathrm{left}(T)) = \mathrm{recmin}(\mathrm{left}(T))$ and $\min(\mathrm{right}(T)) = \mathrm{recmin}(\mathrm{right}(T))$, hence
$$\min(T) = \min\{\mathrm{num}(T), \mathrm{recmin}(\mathrm{left}(T)), \mathrm{recmin}(\mathrm{right}(T))\} = \mathrm{recmin}(T).$$

By structural induction, $\mathrm{recmin}(T) = \min(T)$ for all $T \in \text{RecTr}$.
