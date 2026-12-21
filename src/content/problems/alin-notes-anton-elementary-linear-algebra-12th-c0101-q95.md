---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q95"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 122)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The figure is kept as a monochrome raster crop of the source page."
---

## Problem

The accompanying figure shows a network in which the flow rate and direction of flow in certain branches are known. Find the flow rates and directions of flow in the remaining branches.

![Network diamond with known and unknown flow rates](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0101-q95-fig1-fallback.png)

## Hint

Apply conservation of flow at each node: what enters must leave.

## Solution

Label the nodes top $T$, left $L$, right $R$, bottom $B$, and let $a$ be the flow on $T \to L$, $b$ on $T \to R$, and $c$ on $L \to B$. The known flows are:

- $50$ entering $T$
- $30$ leaving $L$
- $60$ leaving $R$
- $40$ entering $B$
- $50$ from $B$ to $R$

Conservation at each node gives
$$\begin{aligned} T: \quad & 50 = a + b \\ R: \quad & b + 50 = 60 \\ B: \quad & 40 + c = 50 \\ L: \quad & a = 30 + c \end{aligned}$$

From $R$, $b = 10$. From $B$, $c = 10$. Then $a = 30 + 10 = 40$, and the equation at $T$ checks: $50 = 40 + 10$.

So the flows are $40$ from top to left, $10$ from top to right, and $10$ from left to bottom. All are positive, so the directions drawn are correct.
