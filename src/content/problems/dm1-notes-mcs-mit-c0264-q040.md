---
id: "dm1-notes-mcs-mit-c0264-q040"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 40
question_label: "7.40"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 298-299 / book pp. 290-291)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Figures 7.13 and 7.14 were not reproduced. Their branch structure was recovered from the figure labels in the text layer: N has branches B and S; S has branches R and U; R has branches V and W; R' has branches N' and S'; N' has branches B and V; S' has branches W and U."
references:
  - kind: figure
    label: Figure 7.13
    source: md_01/refs/mcs_mit.pdf
  - kind: figure
    label: Figure 7.14
    source: md_01/refs/mcs_mit.pdf
    page: 298
    excerpt: 'Figure 7.14 R’ is the rearrangement of tree N in Figure 7.13. (b) Prove by structural induction on the definition of RecTr (Definition 7.6.8) that in a recursive tree, there is always one more leaf than there are internal subtrees: Lemma. If T 2 RecTr, then jleaves.T /j D 1 C jinternal.T /j:'

---

## Problem

Suppose $B$ is an AVL tree of depth $d$, $S$ is an AVL tree of depth $d+2$, and $N$ is a search tree with branches $B$ and $S$ as shown in Figure 7.13. Also, $S$ has as branches an AVL tree $R$ of depth $d+1$ and an AVL tree $U$ with depth $d$, as shown.

We define $R', N', S'$ to be new trees with
$$\mathrm{num}(R') = \mathrm{num}(R)$$
$$\mathrm{num}(N') = \mathrm{num}(N)$$
$$\mathrm{num}(S') = \mathrm{num}(S),$$
with branches as indicated in Figure 7.14.

Verify that $R'$ is an AVL tree and $\mathrm{nums}(R') = \mathrm{nums}(N)$.

## Hint

From the figures, $N = \langle B, S\rangle$, $S = \langle R, U\rangle$, $R = \langle V, W\rangle$, and $R' = \langle N', S'\rangle$ with $N' = \langle B, V\rangle$, $S' = \langle W, U\rangle$. Use that $R$ is AVL of depth $d+1$, so $V$ and $W$ have depth at most $d$, one of them exactly $d$.

## Solution

Reading the figures, the trees are
$$N = \langle B, S\rangle, \quad S = \langle R, U\rangle, \quad R = \langle V, W\rangle,$$
$$R' = \langle N', S'\rangle, \quad N' = \langle B, V\rangle, \quad S' = \langle W, U\rangle,$$
with $\mathrm{num}(R') = \mathrm{num}(R)$, $\mathrm{num}(N') = \mathrm{num}(N)$, $\mathrm{num}(S') = \mathrm{num}(S)$.

AVL property: $R$ is an AVL tree of depth $d+1$, so $\mathrm{depth}(V), \mathrm{depth}(W) \le d$, at least one equals $d$, and $|\mathrm{depth}(V) - \mathrm{depth}(W)| \le 1$. Then
$$\mathrm{depth}(N') = 1 + \max(d, \mathrm{depth}(V)) = d+1, \qquad \mathrm{depth}(S') = 1 + \max(\mathrm{depth}(W), d) = d+1.$$
The branches of $R'$ have equal depth, so $R'$ is balanced at the root. The subtrees $B, V, W, U$ are AVL (subtrees of AVL trees), and $N', S'$ are balanced since $|\mathrm{depth}(B) - \mathrm{depth}(V)| = |d - \mathrm{depth}(V)| \le 1$ and $|\mathrm{depth}(W) - \mathrm{depth}(U)| = |\mathrm{depth}(W) - d| \le 1$. Hence $R'$ is an AVL tree (of depth $d+2$).

Labels:
$$\mathrm{nums}(N) = \{num(N)\} \cup \mathrm{nums}(B) \cup \mathrm{nums}(S) = \{num(N)\} \cup \mathrm{nums}(B) \cup \{num(S)\} \cup \mathrm{nums}(R) \cup \mathrm{nums}(U),$$
and $\mathrm{nums}(R) = \{num(R)\} \cup \mathrm{nums}(V) \cup \mathrm{nums}(W)$. On the other hand
$$\mathrm{nums}(R') = \{num(R)\} \cup \mathrm{nums}(N') \cup \mathrm{nums}(S') = \{num(R)\} \cup \{num(N)\} \cup \mathrm{nums}(B) \cup \mathrm{nums}(V) \cup \{num(S)\} \cup \mathrm{nums}(W) \cup \mathrm{nums}(U).$$
Both expressions equal $\{num(N), num(S), num(R)\} \cup \mathrm{nums}(B) \cup \mathrm{nums}(V) \cup \mathrm{nums}(W) \cup \mathrm{nums}(U)$, so $\mathrm{nums}(R') = \mathrm{nums}(N)$.
