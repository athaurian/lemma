---
id: "dm1-notes-mcs-mit-c0264-q006"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 6
question_label: "7.6"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 268-269 / book pp. 260-261)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Figure 7.7 is a picture of the tree G. Its structure was recovered from the PDF span coordinates: G has children G1 and a leaf win, G1 has children a leaf win and G1,2, and G1,2 has children lose and win. The figure was extracted from the original vector drawing on PDF page 269 as an SVG rather than recreated."
references:
  - kind: figure
    label: Figure 7.7
    source: md_01/refs/mcs_mit.pdf
    page: 269
    excerpt: "Figure 7.7 A picture of a binary tree G. (a) Write out (using angle brackets and labels bintree, leaf, etc.) the binary-2PG G pictured in Figure 7.7. The value of flatten.G/ for G 2 binary-2PG is the sequence of labels in L of the leaves of G. For example, for the binary-2PG G pictured in Figure 7.7, flatten.G/ D .win; lose; win; win/: (b) Give a recursive definition of flatten. (You may use the operation of concatenation (append) of two sequences.) (c) Prove by structural induction on the definitions of flatten and size that 2 \x01 length.flatten.G// D jGj C 1:"

---

## Problem

Definition. The recursive data type binary-2PG of binary trees with leaf labels $L$ is defined recursively as follows:

- Base case: $\langle\text{leaf}, l\rangle \in \text{binary-2PG}$, for all labels $l \in L$
- Constructor case: If $G_1, G_2 \in \text{binary-2PG}$, then
$$\langle\text{bintree}, G_1, G_2\rangle \in \text{binary-2PG}.$$

The size $|G|$ of $G \in \text{binary-2PG}$ is defined recursively on this definition by:

Base case:
$$|\langle\text{leaf}, l\rangle| := 1, \quad \text{for all } l \in L.$$

Constructor case:
$$|\langle\text{bintree}, G_1, G_2\rangle| := |G_1| + |G_2| + 1.$$

For example, the size of the binary-2PG $G$ pictured in Figure 7.7 is $7$.

![Binary tree G from Figure 7.7: the root has children G1 and a leaf labelled win, G1 has a leaf labelled win and G1,2, and G1,2 has leaves labelled lose and win](/diagrams/dm1-notes-mcs-mit-c0264-q006-fig1.svg)

(a) Write out (using angle brackets and labels bintree, leaf, etc.) the binary-2PG $G$ pictured in Figure 7.7.

The value of $\mathrm{flatten}(G)$ for $G \in \text{binary-2PG}$ is the sequence of labels in $L$ of the leaves of $G$. For example, for the binary-2PG $G$ pictured in Figure 7.7,
$$\mathrm{flatten}(G) = (\text{win}, \text{lose}, \text{win}, \text{win}).$$

(b) Give a recursive definition of flatten. (You may use the operation of concatenation (append) of two sequences.)

(c) Prove by structural induction on the definitions of flatten and size that
$$
2 \cdot \mathrm{length}(\mathrm{flatten}(G)) = |G| + 1. \tag{7.50}
$$

## Hint

(a) Read the tree top-down. Each internal node is a bintree with a left and a right child. (b) A leaf flattens to a one-element sequence and an internal node appends the flattens of its children. (c) Induct on $G$. Use that length distributes over append.

## Solution

(a) From Figure 7.7, with
$$G_{1,2} = \langle\text{bintree}, \langle\text{leaf}, \text{lose}\rangle, \langle\text{leaf}, \text{win}\rangle\rangle,$$
$$G_1 = \langle\text{bintree}, \langle\text{leaf}, \text{win}\rangle, G_{1,2}\rangle,$$
the tree is
$$G = \langle\text{bintree}, G_1, \langle\text{leaf}, \text{win}\rangle\rangle.$$
Fully expanded,
$$G = \boxed{\langle\text{bintree}, \langle\text{bintree}, \langle\text{leaf}, \text{win}\rangle, \langle\text{bintree}, \langle\text{leaf}, \text{lose}\rangle, \langle\text{leaf}, \text{win}\rangle\rangle\rangle, \langle\text{leaf}, \text{win}\rangle\rangle}.$$
It has four leaves and three internal nodes, matching $|G| = 7$ and $\mathrm{flatten}(G) = (\text{win}, \text{lose}, \text{win}, \text{win})$.

(b) Base case: $\mathrm{flatten}(\langle\text{leaf}, l\rangle) := \boxed{(l)}$.
Constructor case: $\mathrm{flatten}(\langle\text{bintree}, G_1, G_2\rangle) := \boxed{\mathrm{flatten}(G_1) \cdot \mathrm{flatten}(G_2)}$, where $\cdot$ is sequence concatenation.

(c) Prove $P(G) :\iff 2 \cdot \mathrm{length}(\mathrm{flatten}(G)) = |G| + 1$ by structural induction.

Base case: $G = \langle\text{leaf}, l\rangle$. Then $\mathrm{flatten}(G) = (l)$ has length $1$ and $|G| = 1$, so $2 \cdot 1 = 1 + 1$.

Constructor case: $G = \langle\text{bintree}, G_1, G_2\rangle$. Then
$$\mathrm{length}(\mathrm{flatten}(G)) = \mathrm{length}(\mathrm{flatten}(G_1)) + \mathrm{length}(\mathrm{flatten}(G_2)).$$
By the induction hypothesis, $\mathrm{length}(\mathrm{flatten}(G_i)) = (|G_i| + 1)/2$ for $i = 1, 2$, hence
$$2 \cdot \mathrm{length}(\mathrm{flatten}(G)) = (|G_1| + 1) + (|G_2| + 1) = |G_1| + |G_2| + 1 + 1 = |G| + 1.$$

By structural induction, (7.50) holds for all $G \in \text{binary-2PG}$.
