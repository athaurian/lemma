---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q103"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 18
question_label: "18*"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 363)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use strong induction to show that when a simple polygon $P$ with consecutive vertices $v_1, v_2, \ldots, v_n$ is triangulated into $n-2$ triangles, the $n-2$ triangles can be numbered $1, 2, \ldots, n-2$ so that $v_i$ is a vertex of triangle $i$ for $i = 1, 2, \ldots, n-2$.

## Hint

Strong induction on $n$. An ear at vertex $v_j$ has an interior diagonal between $v_{j-1}$ and $v_{j+1}$. Remove $v_j$, apply the inductive hypothesis to the $(n-1)$-gon, then renumber and give the ear number $j$.

## Solution

Let $P(n)$ be the statement for a triangulated simple polygon with $n$ vertices $v_1, \ldots, v_n$ in consecutive order.

**Basis step ($n = 3$).** The single triangle contains $v_1$, so number it $1$.

**Inductive step.** Assume $P(m)$ for all $3 \le m \le k$ and let $P$ be a triangulated simple polygon with $k+1$ vertices. By Lemma 1 of Section 5.2 (an interior diagonal exists), some triangle of the triangulation is an ear: its two sides are $v_{j-1}v_j$ and $v_jv_{j+1}$ and the segment $v_{j-1}v_{j+1}$ is an interior diagonal. Remove $v_j$ to obtain a triangulated $k$-gon $P'$ with vertices
$$w_1, \ldots, w_k = v_1, \ldots, v_{j-1}, v_{j+1}, \ldots, v_{k+1}.$$
By the inductive hypothesis the $k-2$ triangles of $P'$ are numbered $1, \ldots, k-2$ with $w_i$ a vertex of triangle $i$.

Renumber in $P$: for $i < j$ keep number $i$ (then $v_i = w_i$ is a vertex), for $i \ge j$ shift the number $i$ to $i+1$ (then the triangle contains $w_i = v_{i+1}$, so $v_{i+1}$ is a vertex of triangle $i+1$). Finally assign number $j$ to the ear triangle, which contains $v_j$. Every number $1, \ldots, k-1 = (k+1)-2$ is used exactly once and $v_i$ belongs to triangle $i$ for every $i$.

**Conclusion.** By strong induction, $P(n)$ holds for every $n \ge 3$.
