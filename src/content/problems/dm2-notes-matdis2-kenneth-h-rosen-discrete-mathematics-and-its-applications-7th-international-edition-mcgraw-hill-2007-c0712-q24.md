---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q24"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 45
question_label: "45"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that a simple graph $G$ with $n$ vertices is connected if it has more than $(n-1)(n-2)/2$ edges.

## Hint

If $G$ were disconnected with parts of sizes $k$ and $n-k$, at least $k(n-k) \ge n-1$ edges would be missing.

## Solution

Suppose $G$ is disconnected. Split its vertices into a set $A$ of size $k$ ($1 \le k \le n-1$) and the rest $B$ of size $n-k$, where no edge joins $A$ to $B$. The complete graph on $n$ vertices has $\binom{n}{2}$ edges, so
$$|E(G)| \le \binom{n}{2} - k(n-k) \le \binom{n}{2} - (n-1) = \frac{(n-1)(n-2)}{2},$$
using $k(n-k) \ge n-1$ for $1 \le k \le n-1$. This contradicts $|E(G)| > (n-1)(n-2)/2$. Hence $G$ is connected. $\blacksquare$
