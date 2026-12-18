---
id: "dm1-notes-mcs-mit-c0264-q042"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 42
question_label: "7.42"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 299-300 / book pp. 291-292)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: definition
    label: Definition 7.6.24
    source: md_01/refs/mcs_mit.pdf
    page: 261
    excerpt: 'Definition 7.6.24. The Search trees T 2 BBTr are defined recursively as follows: Base case: (T 2 Leaves). T is a Search tree. Constructor case: (T 2 Branching). If left.T / and right.T / are both Search trees, and max.left.T // < num.T / < min.right.T //; then T is a Search tree. Since Search trees by definition can’t have subtrees with the same label, they have no shared subtrees. So every Search tree is a recursive tree in RecTr. The simple procedure for finding a number in a Search tree explained at the beginning of this section can now be described as a recursive function srch.'

---

## Problem

(a) Edit the labels in this size 11 tree $T$ so it becomes a search tree for the set of labels $[1::11]$.

```
                        T
                       / \
                      /   \
                     A     B
                    / \   / \
                   /   \ E   F
                  C     D
                 / \   / \
                G   H I   J
```

(b) Let $T$ be a search tree whose labels are the consecutive integers in the interval $[a::b]$ where $a, b$ are odd integers with $b - a = \mathrm{size}(T) - 1$ (for example, $[1::\mathrm{size}(T)]$). Prove by structural induction on Definition 7.6.24 of search tree that the leaves of $T$ are precisely the subtrees whose label is an odd number:
$$
\mathrm{leaves}(T) = \{S \in \mathrm{Subtrs}(T) \mid \mathrm{num}(S) \text{ is odd}\}. \tag{odd-label}
$$

It now follows that a search tree for a given set of values cannot have any leaves, and therefore cannot have any subtrees, in common with a search for the given values after just one deletion and one insertion.

For example, suppose $T$ is a search tree for the values $[1::n]$, and $U$ is a search tree for these values after deleting 1 and inserting $n+1$, that is $\mathrm{nums}(U) = [2::(n+1)]$. Then the leaves of $T$ are all odd numbered, and the leaves of $U$ will be even numbered (think why!$^{14}$).

This contrasts dramatically with the case of AVL trees, in which leaves are allowed to hold two values. Storing two values at leaves provides enough "slack" to allow incremental updating of the overall tree, so that after an insertion and deletion, the updated tree can share all but proportional to $\log_2(\text{tree size})$ subtrees.

Reminder:

Definition. The Search trees $T \in \text{BBTr}$ are defined recursively as follows:

Base case: ($T \in \text{Leaves}$). $T$ is a Search tree.

Constructor case: ($T \in \text{Branching}$). If $\mathrm{left}(T)$ and $\mathrm{right}(T)$ are both Search trees, and
$$\max(\mathrm{left}(T)) < \mathrm{num}(T) < \min(\mathrm{right}(T)),$$
then $T$ is a Search tree.

$^{14}$ Subtracting one from all the labels of $U$ turns it into a search tree for $[1::n]$ whose leaves must have odd numbered labels. Alternatively, the argument of part (b) could simply be applied to even numbered $a, b$.

## Hint

(a) In-order traversal of a search tree lists its labels in increasing order, so put the labels $1, 2, \dots, 11$ on the nodes in the order in which an in-order traversal visits them. (b) Use that in-order traversal of a search tree lists the labels in increasing order, and that in a full binary tree the leaves occupy the odd in-order positions.

## Solution

(a) The in-order traversal visits the nodes in the order
$$G, C, H, A, I, D, J, T, E, B, F,$$
so assign $G=1$, $C=2$, $H=3$, $A=4$, $I=5$, $D=6$, $J=7$, $T=8$, $E=9$, $B=10$, $F=11$:

```
                        8
                       / \
                      /   \
                     4    10
                    / \   / \
                   /   \ 9  11
                  2     6
                 / \   / \
                1   3 5   7
```

(b) In a search tree, in-order traversal lists the labels in increasing order: this follows by structural induction from $\max(\mathrm{left}(T)) < \mathrm{num}(T) < \min(\mathrm{right}(T))$, since in-order lists the left subtree, then the root, then the right subtree.

Also, in a full binary tree of odd size, the leaves occupy exactly the odd positions of the in-order traversal, and the internal nodes the even positions: for a leaf tree this is position 1; for a branching tree, in-order is (left subtree of odd size), root, (right subtree of odd size), and if leaves of a subtree of odd size $2s+1$ are at odd positions within it, then the left part occupies positions $1, \dots, 2s+1$ with leaves at odd positions, the root is at position $2s+2$, and the right subtree's leaves are at $2s+2 +$ (odd) $=$ odd positions.

Now $T$ has consecutive labels $a, a+1, \dots, b$ with $a$ odd and $b - a = \mathrm{size}(T) - 1$, so $\mathrm{size}(T) = b - a + 1$ is odd. The $k$-th label in increasing order is $a + k - 1$, which is odd exactly when $k$ is odd (since $a$ is odd). A subtree $S$ is a leaf exactly when it occupies an odd in-order position $k$, and then $\mathrm{num}(S) = a + k - 1$ is odd. Conversely, if $S$ is not a leaf, it occupies an even position and its label is even. Hence $\mathrm{leaves}(T) = \{S \in \mathrm{Subtrs}(T) \mid \mathrm{num}(S) \text{ is odd}\}$.

This is a structural induction in the sense that the two facts used (in-order lists labels increasingly, and leaves are at odd in-order positions) are proved by structural induction on the recursive definition of search tree.
