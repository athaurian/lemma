---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q107"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 22
question_label: "22*"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references: []
has_diagram: false
has_illegible: false
---

## Problem

Let $P(n)$ be the statement that when nonintersecting diagonals are drawn inside a convex polygon with $n$ sides, at least two vertices of the polygon are not endpoints of any of these diagonals.

a) Show that when we attempt to prove $P(n)$ for all integers $n$ with $n \ge 3$ using strong induction, the inductive step does not go through.

b) Show that we can prove that $P(n)$ is true for all integers $n$ with $n \ge 3$ by proving by strong induction the stronger assertion $Q(n)$, for $n \ge 4$, where $Q(n)$ states that whenever nonintersecting diagonals are drawn inside a convex polygon with $n$ sides, at least two nonadjacent vertices are not endpoints of any of these diagonals.

## Hint

In (a), splitting along a diagonal gives two smaller polygons whose guaranteed free vertices may both be endpoints of the shared diagonal. In (b) the nonadjacency clause rules that out: in a subpolygon the two endpoints of the shared side are adjacent, so a guaranteed nonadjacent pair cannot be exactly those endpoints.

## Solution

**a)** With $P(3)$ trivial, the inductive step for a polygon with $n$ sides splits along a diagonal $d$ into polygons with $s$ and $t$ sides, $s + t = n + 2$. From each part the hypothesis gives two free vertices, but for the quadrilateral part these could be precisely the endpoints of $d$ (the endpoints of $d$ are free with respect to diagonals inside that part). All four guaranteed vertices may then lie on $d$, and no vertex of the whole polygon is shown to be free. There is no control over which two vertices the hypothesis returns, so the step does not go through.

**b)** Prove $Q(n)$ by strong induction on $n \ge 4$.

*Basis step ($n = 4$).* A quadrilateral has at most one diagonal. Its two endpoints are adjacent, and the other two vertices are nonadjacent and free.

*Inductive step.* Let $P$ be an $n$-gon, $n \ge 5$, with a set $D$ of nonintersecting diagonals, and assume $Q(m)$ for all $4 \le m \le n-1$. If $D$ is empty, any two nonadjacent vertices are free.

Otherwise the diagonals cut $P$ into regions (faces). Build the region tree, whose nodes are the regions and whose edges are the diagonals. It has a leaf region $R$ that shares exactly one diagonal $d = uv$ with the rest of the polygon. Let $R$ have $m$ sides, so $m-1$ of them are sides of $P$ and one is $d$.

Every vertex of $R$ other than $u$ and $v$ is free in $P$: no diagonal lies inside the region $R$, and such a vertex touches no other region, so it is an endpoint of no diagonal at all.

- If $m \ge 5$, then $R$ has $m-2 \ge 3$ such vertices. Among any three vertices two are nonadjacent, giving two nonadjacent free vertices.
- If $m = 4$ or $m = 3$, then $R$ has one or two vertices off $d$. The rest of the polygon, after removing the $m-2$ vertices of $R$ off $d$, is a convex polygon with $n' = n - (m-2)$ sides and some nonintersecting diagonals. If $n' \ge 4$, by the inductive hypothesis it has two nonadjacent free vertices $x, y$. If $n' = 3$ (only when $n = 5$ and $m = 4$), its third vertex $w$ is a vertex of the only triangle of the rest, so $w$ is free in $P$ and nonadjacent to every vertex of $R$ off $d$, and we can take $x = w$; then $y$ is not needed. In the first case at most one of $x, y$ is an endpoint of $d$ (endpoints of $d$ are adjacent), so one of them, say $x$, is not $u$ or $v$. Then $x$ is free in $P$ and nonadjacent to every vertex of $R$ off $d$ (adjacency crosses regions only along $d$, and $x \notin \{u,v\}$). Taking $x$ together with any vertex of $R$ off $d$ gives two nonadjacent free vertices.

**Conclusion.** By strong induction, $Q(n)$ holds for every $n \ge 4$, so $P(n)$ holds for every $n \ge 3$.
