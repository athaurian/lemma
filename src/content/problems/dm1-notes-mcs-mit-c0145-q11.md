---
id: "dm1-notes-mcs-mit-c0145-q11"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 11
question_label: "5.11"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 167-168)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Source figure 5.11 is not reproduced (text-only extraction)."
---

## Problem

**Problem 5.11.** The Math for Computer Science mascot, Theory Hippotamus, made a startling discovery while playing with his prized collection of unit squares over the weekend. Here is what happened.

First, Theory Hippotamus put his favorite unit square down on the floor as in Figure 5.11 (a). He noted that the length of the periphery of the resulting shape was 4, an even number. Next, he put a second unit square down next to the first so that the two squares shared an edge as in Figure 5.11 (b). He noticed that the length of the periphery of the resulting shape was now 6, which is also an even number. (The periphery of each shape in the figure is indicated by a thicker line.) Theory Hippotamus continued to place squares so that each new square shared an edge with at least one previously-placed square and no squares overlapped. Eventually, he arrived at the shape in Figure 5.11 (c). He realized that the length of the periphery of this shape was 36, which is again an even number.

Our plucky porcine pal is perplexed by this peculiar pattern. Use induction on the number of squares to prove that the length of the periphery is always even, no matter how many squares Theory Hippotamus places or how he arranges them.

## Hint

Adding one square that shares $k$ unit edges with the existing shape changes the periphery by $4 - 2k$.

## Solution

Let $P(n)$ be: every shape made of $n$ unit squares, placed edge-to-edge without overlap and connected, has even periphery.

**Base case** ($n = 1$). A single unit square has periphery $4$, which is even.

**Inductive step.** Assume $P(n)$ and take a shape of $n+1$ squares built by placing one square that shares $k \ge 1$ unit edges with a shape of $n$ squares. The new square contributes $4$ unit segments to the periphery, and each of the $k$ shared edges ceases to be on the periphery, removing $2$ segments per shared edge. The periphery changes by $4 - 2k$, which is even. The periphery of the old shape is even by $P(n)$, so the periphery of the new shape is even as well.

By induction the periphery is even for every number of squares and every arrangement.
