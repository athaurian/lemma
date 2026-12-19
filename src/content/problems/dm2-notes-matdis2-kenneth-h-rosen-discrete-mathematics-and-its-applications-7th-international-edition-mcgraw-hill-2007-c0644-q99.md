---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q99"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 99
question_label: "Supp. #32"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 658 / book p. 637)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

32. Show that every finite poset can be partitioned into $k$ chains, where $k$ is the largest number of elements in an antichain in this poset.

## Hint

This is Dilworth's theorem. Compare the minimum number of chains in a chain partition with the maximum size of an antichain by translating chain partitions into matchings of a bipartite graph, and use König's theorem that the maximum matching size equals the minimum vertex cover size.

## Solution

Let $P$ be a finite poset with $n$ elements and width $k$ (the largest antichain size). Call a partition of $P$ into chains a chain cover and let $r$ be the minimum number of chains in a chain cover.

First, $k \le r$: an antichain meets each chain in at most one element, so it has at most $r$ elements.

For $r \le k$, build the bipartite graph $G$ with two copies $L = \{x_L\}$ and $R = \{x_R\}$ of $P$ and an edge $x_L y_R$ whenever $x \prec y$. Let $\nu$ be the maximum matching size.

A chain cover with $r$ chains gives a matching of size $n - r$ by linking consecutive elements, so $\nu \ge n - r$. Conversely, a matching $M$ gives every element at most one successor and one predecessor. Since $x \prec y$ excludes cycles, the components of $M$ are paths, which are chains, so $M$ gives a chain cover with $n - |M|$ chains. Hence $r = n - \nu$.

König's theorem for bipartite graphs states that $\nu$ equals the minimum size $\tau$ of a vertex cover. Here is a short proof. Take a maximum matching $M$, let $U$ be the unmatched vertices of $L$, and let $Z$ be the vertices reachable from $U$ by alternating paths that start with an unmatched edge from $L$ to $R$ and alternate unmatched and matched edges. Then $K = (L \setminus Z) \cup (R \cap Z)$ is a vertex cover, since an edge from $L \setminus Z$ to $R \cap Z$ would extend an alternating path. Every vertex of $K$ lies on a matched edge, and that matched edge joins $L \setminus Z$ to $R \cap Z$, so $|K| = |M| = \nu$. Since every vertex cover must contain one endpoint of each of the $\nu$ disjoint matched edges, $\tau \ge \nu$, hence $\tau = \nu$.

Now take a minimum vertex cover $C$ of $G$ with $|C| = \nu$, and let

$$A = \{x \in P \mid x_L \notin C \text{ and } x_R \notin C\}.$$

The set $A$ is an antichain: if $x, y \in A$ and $x \prec y$, then the edge $x_L y_R$ is not covered by $C$. Furthermore

$$|A| = n - |\{x \mid x_L \in C \text{ or } x_R \in C\}| \ge n - |C| = n - \nu = r,$$

because the set on the left is the union of the two sets $\{x \mid x_L \in C\}$ and $\{x \mid x_R \in C\}$ whose sizes add up to $|C|$. Hence $k \ge |A| \ge r$.

Combining $k \le r$ and $k \ge r$ gives $k = r$, that is, $P$ can be partitioned into $k$ chains.
