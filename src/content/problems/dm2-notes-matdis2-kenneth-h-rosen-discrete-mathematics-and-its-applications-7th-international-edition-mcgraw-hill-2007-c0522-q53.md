---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q53"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 53
question_label: "Exercise 53"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 534)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Construct the algorithm described in the text after Algorithm 1 for determining which talks should be scheduled to maximize the total number of attendees and not just the maximum total number of attendees determined by Algorithm 1.

## Hint

Use the criterion $w_j + T(p(j)) \ge T(j-1)$ to decide whether talk $j$ belongs to an optimal schedule, then move to $p(j)$ or to $j - 1$.

## Solution

Algorithm (given the values $p(j)$ and $T(j)$ computed by Algorithm 1):

1. Set $j := n$ and $S := \emptyset$.
2. While $j \ge 1$:
   - If $w_j + T(p(j)) \ge T(j-1)$, put talk $j$ in $S$ and set $j := p(j)$.
   - Otherwise set $j := j - 1$.
3. Return $S$.

The criterion is exactly the choice made in the recurrence $T(j) = \max(w_j + T(p(j)), T(j-1))$: if the first alternative is at least as large, some optimal schedule of the first $j$ talks contains talk $j$, and the remaining talks must be an optimal schedule of the first $p(j)$ talks. Otherwise talk $j$ can be discarded. The loop visits each talk at most once per step, so it runs in $O(n)$ time after Algorithm 1.
