---
id: "dm1-notes-mcs-mit-c0264-q043"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 43
question_label: "7.43"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 300 / book p. 292)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Define and verify correctness of a procedure delete for deleting a value from an AVL tree. The procedure should require a number of label comparisons and new subtrees at worst proportional to log of the size of the AVL tree.

## Hint

Mirror the insert procedure. Search for the value, remove it (a leaf with two labels keeps one, a branching node takes the largest value of its left subtree), then rebalance on the way back up with the same rotations as insert. AVL depth is $O(\log(\mathrm{size}))$.

## Solution

Data type reminders: an AVL tree is a search tree in RecTr in which the depths of the two branches of every nonleaf subtree differ by at most 1, and leaves may hold one or two labels.

Definition (recursive on the AVL tree $T$, with $r \in \mathbb{R}$):
$$\mathrm{delete}(T, r) := \begin{cases} T & \text{if } r \notin \mathrm{nums}(T), \\ T & \text{if } r \notin \mathrm{num}(T) \text{ and } T \text{ is a leaf}, \\ \mathrm{del\text{-}node}(T, r) & \text{otherwise,} \end{cases}$$
where, for branching $T$ with branches $A$ and $B$ (the one containing $r$ chosen by comparison, as in search),
$$\mathrm{del\text{-}node}(T, r) := \mathrm{rebalance}\big(T, \mathrm{replace}(T, A, \mathrm{delete}(A, r))\big).$$
The cases are:
1. If $r = \mathrm{num}(T)$ is a label of a leaf with two labels, remove it from the leaf (the other label stays).
2. If $r = \mathrm{num}(T)$ at a branching node, let $m$ be the largest label in the left subtree, set $\mathrm{num}(T) := m$ and replace the left subtree by $\mathrm{delete}(\mathrm{left}(T), m)$. (Symmetrically one could use the least label of the right subtree.)
3. Otherwise recurse into the branch whose label range contains $r$.
4. If a leaf with a single label is emptied, return the empty marker to its parent, which replaces the leaf by its sibling's subtree (the sibling has a label, since the parent had two branches) and continues rebalancing.

$\mathrm{rebalance}$ checks the two branch depths of every node on the return path. If they differ by at most 1, it returns the node unchanged. If they differ by 2, it performs the same single or double rotation as the AVL insert procedure (case analysis on the depth of the grandchildren), producing a tree whose two branches differ by at most 1. Each rotation creates $O(1)$ new nodes.

Correctness: (i) the search path reaches $r$ exactly when $r \in \mathrm{nums}(T)$, and in the removal cases every label except $r$ is preserved: in case 2, $m$ is removed from the left subtree and installed at the root, and the search-tree ordering survives since $m$ was the largest label there. By structural induction, $\mathrm{nums}(\mathrm{delete}(T,r)) = \mathrm{nums}(T) \setminus \{r\}$. (ii) The rebalancing restores the AVL condition: the only node whose balance can change is on the path, and a rotation restores the depth invariant exactly as in the insert proof. By induction on the depth, delete returns an AVL tree.

Complexity: by Corollary 7.6.22, $\mathrm{depth}(T) \le 1.44 \log_2(\mathrm{size}(T))$. The procedure follows one root-to-leaf path, performing $O(1)$ label comparisons and creating $O(1)$ new subtrees per level, for $O(\log(\mathrm{size}(T)))$ comparisons and new subtrees.
