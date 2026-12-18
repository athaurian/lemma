---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q102"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 17
question_label: "17"
points: null
language: "en"
topics:
  - "strong-induction"
  - "counting-rules"
difficulty: 2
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

Use strong induction to show that if a simple polygon with at least four sides is triangulated, then at least two of the triangles in the triangulation have two sides that border the exterior of the polygon.

## Hint

Strong induction on the number of sides. A diagonal splits the polygon into two smaller ones, and each has two "ear" triangles by induction. At most one ear per side can touch the diagonal, so at least two ears keep two exterior sides.

## Solution

Let $P(n)$ be the statement for a simple polygon with $n \ge 4$ sides (a triangulated polygon with $n$ sides has $n-2$ triangles).

**Basis step ($n = 4$).** A triangulated quadrilateral has exactly two triangles, and each has two sides on the boundary of the quadrilateral.

**Inductive step.** Assume $P(j)$ for all $4 \le j \le k$ and let $Q$ be a simple polygon with $k+1$ sides, triangulated. It has an interior diagonal $d$ (Lemma 1 of Section 5.2) splitting $Q$ into simple polygons $Q_1$ with $s$ sides and $Q_2$ with $t$ sides, where $s + t = (k+1) + 2$ and $3 \le s, t \le k$. Triangulations of $Q_1$ and $Q_2$ are inherited from that of $Q$.

If $s \ge 4$, by the inductive hypothesis $Q_1$'s triangulation contains at least two triangles with two sides on the boundary of $Q_1$. Each such triangle has at most one side equal to $d$ (a triangle has at most one side on that diagonal), so at least one of the two has two sides on the exterior of $Q$. The same holds for $Q_2$ if $t \ge 4$. If $s = 3$, $Q_1$ is itself a triangle with $3$ exterior sides of which at most one is $d$, so it has two exterior sides of $Q$. The same for $t = 3$.

Since $s, t \ge 3$ and $s + t = k + 3 \ge 7$, at least one of $s, t$ is at least $4$, and each side contributes at least one qualifying triangle, with the exception handled by counting: the two ear triangles guaranteed on each side can use the diagonal at most once each, so at most two of the four ears lose a side to $d$, leaving at least two with two exterior sides of $Q$.

**Conclusion.** By strong induction, $P(n)$ holds for every $n \ge 4$.
