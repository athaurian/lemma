---
id: "dm1-notes-mcs-mit-c0663-q08"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 8
question_label: "15.8"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 704-705)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Figure 15.7 (two example numbered trees with codes 65622 and 432) is illustrative and not reproduced."
references:
  - kind: figure
    label: Figure 15.7
    source: md_01/refs/mcs_mit.pdf

---

## Problem

An $n$-vertex numbered tree is a tree whose vertex set is $[1::n]$ for some $n > 2$. We define the code of the numbered tree to be a sequence of $n-2$ integers in $[1::n]$ obtained by the following recursive process:

If there are more than two vertices left, write down the father of the largest leaf, delete this leaf, and continue this process on the resulting smaller tree. If there are only two vertices left, then stop, the code is complete.

For example, the codes of a couple of numbered trees are shown in Figure 15.7.

(a) Describe a procedure for reconstructing a numbered tree from its code.

(b) Conclude there is a bijection between the $n$-vertex numbered trees and sequences of $(n-2)$ integers in $[1::n]$. State how many $n$-vertex numbered trees there are.

(The necessarily unique node adjacent to a leaf is called its father.)

## Hint

At each step of the code process, the vertices that never appear again in the remaining code are exactly the leaves of the current tree, so the largest of them is the leaf that was deleted.

## Solution

(a) Let the code be $(c_1, \ldots, c_{n-2})$. Maintain a set $V$ of unused labels, initially $\{1, \ldots, n\}$, and a tree with vertex set $V$ and no edges. For $i = 1, \ldots, n-2$:

1. Let $v_i$ be the largest element of the current $V$ that does not occur among $c_i, \ldots, c_{n-2}$.
2. Add the edge $\{v_i, c_i\}$, then delete $v_i$ from $V$.

Finally add the edge between the two remaining elements of $V$.

This produces a tree, since each step attaches a new leaf $v_i$ to a vertex of the eventual remainder and the final step joins the last two vertices, giving exactly $n - 1$ edges on $n$ vertices with no cycles.

(b) The procedure in (a) inverts the coding process. At step $i$, the current tree has vertex set $V$. A vertex of the current tree appears in the remaining code exactly (current degree minus 1) times, because the remaining code is precisely what the coding process would output for the current tree. Hence the vertices absent from the remaining code are exactly the leaves of the current tree, and the coding rule deletes the largest of them. So $v_i$ as chosen in (a) is exactly the leaf deleted at step $i$, and the edge $\{v_i, c_i\}$ is exactly the edge removed at that step. Repeating, the reconstruction recovers each deleted edge in order, and the final edge joins the last two vertices. The two maps are inverse to each other, so they form a bijection.

There are $n$ choices for each of the $n - 2$ code entries, so the number of $n$-vertex numbered trees is
$$\boxed{n^{n-2}}.$$
