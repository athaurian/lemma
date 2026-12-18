---
id: "dm1-notes-mcs-mit-c0713-q40"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 64
question_label: "Problem 15.64"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q40.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 734-735 / book pp. 726-727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.64.

There are 10 students $A, B, \ldots, J$ who will be lined up left to right according to the some rules below.

Rule I: Student A must not be rightmost.

Rule II: Student B must be adjacent to C (directly to the left or right of C).

Rule III: Student D is always second.

You may answer the following questions with a numerical formula that may involve factorials.

(a) How many possible lineups are there that satisfy all three of these rules?

(b) How many possible lineups are there that satisfy at least one of these rules?

## Hint

Fix $D$ in position 2 and count adjacent $B,C$ pairs among the remaining positions. For (a) subtract the lineups with $A$ rightmost. For (b) use Inclusion-Exclusion over the three rules, and note that positions 1 and 3 are not adjacent.

## Solution

There are $10!$ lineups in total.

(a) With $D$ second, the other 9 students fill positions $\{1,3,4,\ldots,10\}$. The adjacent position pairs available for $B,C$ are $(3,4),(4,5),\ldots,(9,10)$, seven pairs. For each pair, $B,C$ can be placed in 2 orders and the remaining 7 students in $7!$ ways, so $B,C$ adjacent gives $7\cdot 2\cdot 7! = 70{,}560$ lineups. Among these, $A$ is rightmost in $6\cdot 2\cdot 6! = 8{,}640$ lineups (six adjacent pairs among $\{1,3,\ldots,9\}$). Hence

$$70{,}560 - 8{,}640 = \boxed{61{,}920}.$$

(b) Count each rule and each intersection.

- Rule I alone: $10! - 9! = 3{,}265{,}920$.
- Rule II alone: 9 adjacent pairs in a line of 10, times 2 orders, times $8!$: $9\cdot 2\cdot 8! = 725{,}760$.
- Rule III alone: $9! = 362{,}880$.
- I and II: $725{,}760 - 8\cdot 2\cdot 7! = 725{,}760 - 80{,}640 = 645{,}120$.
- I and III: $9! - 8! = 322{,}560$.
- II and III: as in (a) without the $A$ condition, $7\cdot 2\cdot 7! = 70{,}560$.
- I, II and III: $61{,}920$ from (a).

By Inclusion-Exclusion,

$$3{,}265{,}920 + 725{,}760 + 362{,}880 - 645{,}120 - 322{,}560 - 70{,}560 + 61{,}920 = \boxed{3{,}378{,}240}.$$
