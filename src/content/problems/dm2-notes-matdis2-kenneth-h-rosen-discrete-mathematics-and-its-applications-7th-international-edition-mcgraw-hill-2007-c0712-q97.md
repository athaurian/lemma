---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q97"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 52
question_label: "52"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that Fleury's algorithm always produces an Euler circuit.

## Hint

Show the trail cannot get stuck before every edge is used, using the choice rule at the last visit to a cycle.

## Solution

Let $G$ be a connected multigraph with all degrees even, let $T$ be the trail produced by Fleury's algorithm, and suppose for contradiction that $T$ is not Euler. The algorithm stops only at a vertex $u$ with no unused edge, so the remaining graph $H$ has an edge but $u$ is isolated in $H$.

In $H$, every vertex has even degree except the start $v_0$ and the end $u$, which are odd (each pass of the trail uses one edge in and one out, and the ends contribute one each). Since $u$ is isolated with an odd degree, $H$ is impossible unless $v_0 = u$: if $v_0 \neq u$, the component of $v_0$ in $H$ would contain exactly one odd vertex, contradicting the handshaking theorem. So $v_0 = u$ and all degrees of $H$ are even; since $H$ has an edge, it contains a cycle $C$.

Now take the edge $e$ chosen by the algorithm the last time the trail left a vertex $w$ of $C$ that is still incident with edges of $C$ in $H$. At that moment $w$ had at least the two edges of $C$, so a non-cut alternative existed (deleting one edge of a cycle leaves $w$ attached to the cycle's remainder). Yet $e$ had to be a cut edge of the remaining graph at that moment: after $e$, no edge of the trail ever touches $C$ again, so all remaining connections from $C$ to the rest of the trail pass through edges already removed, meaning $e$'s removal cut $C$ (or part of it) off. That contradicts Fleury's rule.

Hence $H$ is empty, $T$ uses every edge. Finally, when all edges are used, every degree is even, so the two ends of $T$ coincide: $T$ is a closed trail, an Euler circuit. $\blacksquare$
