---
id: "dm1-notes-mcs-mit-c0264-q044"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 44
question_label: "7.44"
points: null
language: "en"
topics:
  - "mathematical-induction"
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

Prove by structural induction on the definition of recursive binary trees (Def. 7.6.8) that
$$\mathrm{recdepth}(T) = \mathrm{depth}(T)$$
for all $T \in \text{RecTr}$.

## Hint

For a leaf both sides are 0. For a branching tree, a longest path starts with one selector and continues in that branch, so both sides are $1 + \max$ of the values of the branches. Use the induction hypothesis on the branches.

## Solution

Recall the definitions: $\mathrm{depth}(T) = \max\{|PE| \mid \mathrm{subtree}_T(PE) \text{ is a leaf}\}$ (Equation 7.35), and
$$\mathrm{recdepth}(T) := 0 \text{ for a leaf}, \qquad \mathrm{recdepth}(T) := 1 + \max\{\mathrm{recdepth}(\mathrm{left}(T)), \mathrm{recdepth}(\mathrm{right}(T))\}.$$

Structural induction on $T \in \text{RecTr}$.

Base case: $T$ is a leaf. The only path is the empty one, of length 0, ending at a leaf, so $\mathrm{depth}(T) = 0 = \mathrm{recdepth}(T)$.

Constructor case: $T$ is branching with branches $L, R \in \text{RecTr}$. Every path from $T$ to a leaf is either empty or has the form $f \cdot PE'$ where $f \in \{\mathrm{left}, \mathrm{right}\}$ and $PE'$ is a path in $f(T)$ to a leaf. Since $T$ is not a leaf, the maximum is
$$\mathrm{depth}(T) = 1 + \max\{\mathrm{depth}(L), \mathrm{depth}(R)\}.$$
By the induction hypothesis $\mathrm{depth}(L) = \mathrm{recdepth}(L)$ and $\mathrm{depth}(R) = \mathrm{recdepth}(R)$, hence
$$\mathrm{depth}(T) = 1 + \max\{\mathrm{recdepth}(L), \mathrm{recdepth}(R)\} = \mathrm{recdepth}(T).$$

By structural induction, $\mathrm{recdepth}(T) = \mathrm{depth}(T)$ for all $T \in \text{RecTr}$.
