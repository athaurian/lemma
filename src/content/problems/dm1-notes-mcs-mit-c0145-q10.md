---
id: "dm1-notes-mcs-mit-c0145-q10"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 10
question_label: "5.10"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 166-167)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Source figures 5.9 and 5.10 are not reproduced (text-only extraction)."
references:
  - kind: figure
    label: Figure 5.9
    source: md_01/refs/mcs_mit.pdf
    page: 167
    excerpt: Figure 5.9 DET T 0 from Four Copies of DET T Figure 5.10 Trapezoid from Three Triangles

---

## Problem

**Problem 5.10.** Divided Equilateral Triangles (DETs) can be built up as follows:

- A single equilateral triangle counts as a DET whose only unit subtriangle is itself.
- If $T := \triangle$ is a DET, then the equilateral triangle $T'$ built out of four copies of $T$ as shown in Figure 5.9 is also a DET, and the unit subtriangles of $T'$ are exactly the unit subtriangles of each of the copies of $T$.

From here on "subtriangle" will mean unit subtriangle.

(a) Define the length of a DET to be the number of subtriangles with an edge on its base. Prove by induction on length that the total number of subtriangles of a DET is the square of its length.

(b) Show that a DET with one of its corner subtriangles removed can be tiled with trapezoids built out of three subtriangles as in Figure 5.10.

## Hint

For (a), building $T'$ from four copies doubles the length and quadruples the number of subtriangles. For (b), split into four copies and place one trapezoid at the midpoint of the side opposite the removed corner, so that each copy has exactly one corner subtriangle unavailable.

## Solution

(a) Every DET has length $2^k$ for some $k \ge 0$, since the base of $T'$ is made of the bases of two copies of $T$ and so doubles at each construction step. Let $P(k)$ be: every DET of length $2^k$ has $4^k$ subtriangles.

**Base case** ($k = 0$). The single triangle has length $1 = 2^0$ and $1 = 4^0$ subtriangle.

**Inductive step.** Assume $P(k)$. A DET of length $2^{k+1}$ is $T'$ for some DET $T$ of length $2^k$. It consists of four copies of $T$, so it has $4 \cdot 4^k = 4^{k+1}$ subtriangles, which is $(2^{k+1})^2$.

By induction, a DET of length $L$ has $L^2$ subtriangles.

(b) Let $P(k)$ be: a DET of length $2^k$ with one corner subtriangle removed can be tiled by trapezoids of three subtriangles.

**Base case** ($k = 1$). A DET of length $2$ has four subtriangles. Removing a corner leaves exactly three, and they form one trapezoid.

**Inductive step.** Assume $P(k)$ and take a DET $T'$ of length $2^{k+1}$ with a corner subtriangle removed. Split $T'$ into four copies of a DET $T$ of length $2^k$, and let $A$ be the copy containing the removed subtriangle. Consider the midpoint of the side of $T'$ opposite the removed corner. Exactly three subtriangles meet at that point, one from each of the other three copies, and they form a trapezoid (this is the base-case configuration, scaled). Cover them with that trapezoid. Now each of the four copies has exactly one corner subtriangle unavailable, removed in $A$ and covered in the other three, so by $P(k)$ each copy can be tiled. Together with the central trapezoid this tiles $T'$.

By induction $P(k)$ holds for all $k \ge 1$. $\square$
