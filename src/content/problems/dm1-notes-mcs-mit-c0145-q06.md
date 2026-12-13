---
id: "dm1-notes-mcs-mit-c0145-q06"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 6
question_label: "5.6"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 164)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: theorem
    label: Theorem 5.1.2
    source: md_01/refs/mcs_mit.pdf
    page: 150
    excerpt: "Theorem 5.1.2. For all n \x15 0 there exists a tiling of a 2n \x02 2n courtyard with Bill in a central square. Proof. (doomed attempt) The proof is by induction. Let P .n/ be the proposition that there exists a tiling of a 2n \x02 2n courtyard with Bill in the center. Base case: P .0/ is true because Bill fills the whole courtyard. Inductive step: Assume that there is a tiling of a 2n \x02 2n courtyard with Bill in the center for some n \x15 0. We must prove that there is a way to tile a 2nC1 \x02 2nC1 courtyard with Bill in the center . . . . \x04 Now we’re in trouble! The ability to tile a smaller courtyard with Bill in the"

---

## Problem

**Problem 5.6.** (a) Prove by induction that a $2^n \times 2^n$ courtyard with a $1 \times 1$ statue of Bill in a corner can be covered with L-shaped tiles. (Do not assume or reprove the (stronger) result of Theorem 5.1.2 that Bill can be placed anywhere. The point of this problem is to show a different induction hypothesis that works.)

(b) Use the result of part (a) to prove the original claim that there is a tiling with Bill in the middle.

## Hint

For (a) split the courtyard into four quadrants and cover the three central squares of the quadrants without Bill with one L-tile, so every quadrant has exactly one occupied corner. For (b) note that the middle of the courtyard is a corner of each quadrant.

## Solution

(a) Let $P(n)$ be: for every $n \ge 0$, every $2^n \times 2^n$ courtyard with Bill in a corner square can be tiled with L-shaped tiles.

**Base case** ($n = 0$). The courtyard is the single square occupied by Bill and there is nothing to tile.

**Inductive step.** Assume $P(n)$ and consider a $2^{n+1} \times 2^{n+1}$ courtyard with Bill in a corner. Split it into four quadrants of size $2^n \times 2^n$. Bill's quadrant has Bill in a corner, so it can be tiled by $P(n)$. Of the remaining three quadrants, each touches the center of the courtyard in exactly one square. Place one L-shaped tile on those three central squares. Now each of the three quadrants has exactly one corner square occupied, so each can be tiled by $P(n)$. This tiles the whole courtyard, proving $P(n+1)$.

By induction $P(n)$ holds for all $n \ge 0$.

(b) Let $n \ge 1$ and split the $2^n \times 2^n$ courtyard into four quadrants of size $2^{n-1} \times 2^{n-1}$. Bill occupies one of the four central unit squares, hence Bill sits in a corner of its quadrant. Tile Bill's quadrant by part (a). Place one L-shaped tile on the three central squares of the other three quadrants, then tile each of those quadrants by part (a). For $n = 0$ the claim is trivial since Bill fills the courtyard.
