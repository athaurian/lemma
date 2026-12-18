---
id: "dm1-notes-mcs-mit-c0264-q046"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 46
question_label: "7.46"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 301-302 / book pp. 293-294)"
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

(a) Edit the labels in this size 15 tree $T$ so it becomes a search tree for the set of labels $[1::15]$.

```
                              T
                             / \
                            /   \
                           A     B
                          / \   / \
                         C   D E   F
                        /\   /\   /\
                       G  H I  J K  L
                             /\
                            M  N
```

(b) For any recursive tree and set of labels, there is only one way to assign labels to make the tree a search tree. More precisely, let $\mathrm{num}: \text{RecTr} \to \mathbb{R}$ be a labelling function on the recursive binary trees, and suppose $T$ is a search tree under this labelling. Suppose that $\mathrm{numalt}$ is another labelling and that $T$ is also a search tree under $\mathrm{numalt}$ for the same set of labels. Prove by structural induction on the definition of search tree (Definition 7.6.24) that
$$
\mathrm{num}(S) = \mathrm{numalt}(S) \tag{same}
$$
for all subtrees $S \in \mathrm{Subtrs}(T)$.

Reminder:

Definition. The Search trees $T \in \text{BBTr}$ are defined recursively as follows:

Base case: ($T \in \text{Leaves}$). $T$ is a Search tree.

Constructor case: ($T \in \text{Branching}$). If $\mathrm{left}(T)$ and $\mathrm{right}(T)$ are both Search trees, and
$$\max(\mathrm{left}(T)) < \mathrm{num}(T) < \min(\mathrm{right}(T)),$$
then $T$ is a Search tree.

## Hint

(a) In-order traversal assigns the labels in increasing order. (b) At a branching node, the label is forced to be the $(\mathrm{size}(\mathrm{left}(T)) + 1)$-th smallest label of the set, which is the same for both labellings; then apply the induction hypothesis to both branches.

## Solution

(a) In-order traversal visits
$$G, C, H, A, I, D, M, J, N, T, E, B, K, F, L,$$
so assign these nodes the labels $1, 2, \dots, 15$:

```
                              10
                             /  \
                            /    \
                           4     12
                          / \    / \
                         2   6  11 14
                        /\   /\    /\
                       1 3  5 8  13 15
                             /\
                            7  9
```

(b) Structural induction on the search tree $T$.

Base case: $T$ is a leaf. Then $\mathrm{Subtrs}(T) = \{T\}$ and $\mathrm{nums}(T)$ is a single label, so $\mathrm{num}(T) = \mathrm{numalt}(T)$.

Constructor case: $T$ is branching with branches $L$ and $R$. In a search tree, in-order traversal lists the labels increasingly, and the root comes after the whole left subtree, so $\mathrm{num}(T)$ is the $(\mathrm{size}(L)+1)$-th smallest element of $\mathrm{nums}(T)$ (and similarly for $\mathrm{numalt}$). Both labelings have the same label set and the same tree, hence the same $\mathrm{size}(L)$, so $\mathrm{num}(T) = \mathrm{numalt}(T)$.

Moreover, the label set of the left subtree is determined: it consists of the $\mathrm{size}(L)$ smallest labels of $\mathrm{nums}(T)$ (all labels below $\mathrm{num}(T)$), and likewise under $\mathrm{numalt}$. Hence $\mathrm{nums}_{\mathrm{num}}(L) = \mathrm{nums}_{\mathrm{numalt}}(L)$, and similarly for $R$. Applying the induction hypothesis to $L$ and $R$ gives $\mathrm{num}(S) = \mathrm{numalt}(S)$ for all $S \in \mathrm{Subtrs}(L) \cup \mathrm{Subtrs}(R)$, and together with the root case for $S = T$, for all $S \in \mathrm{Subtrs}(T)$.
