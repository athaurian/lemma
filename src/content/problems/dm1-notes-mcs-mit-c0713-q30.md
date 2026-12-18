---
id: "dm1-notes-mcs-mit-c0713-q30"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 54
question_label: "Problem 15.54"
points: null
language: "en"
topics:
  - "sets"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q30.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 726 / book p. 718)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.54.

Let $A_1$, $A_2$, $A_3$ be sets with $|A_1| = 100$, $|A_2| = 1{,}000$, and $|A_3| = 10{,}000$.

Determine $|A_1 \cup A_2 \cup A_3|$ in each of the following cases, or give an example showing that the value cannot be determined.

(a) $A_1 \subset A_2 \subset A_3$.

(b) The sets are pairwise disjoint.

(c) For any two of the sets, there is exactly one element in both.

(d) There are two elements common to each pair of sets and one element in all three sets.

## Hint

Use Inclusion-Exclusion for the union of three sets, and watch the triple intersection in (c).

## Solution

Write $|A_1\cup A_2\cup A_3| = 100 + 1000 + 10000 - (|A_1\cap A_2| + |A_1\cap A_3| + |A_2\cap A_3|) + |A_1\cap A_2\cap A_3|$.

(a) If $A_1 \subset A_2 \subset A_3$ then the union is $A_3$, so $|A_1\cup A_2\cup A_3| = \boxed{10{,}000}$.

(b) Pairwise disjoint means all intersections are empty, so the union has $100 + 1000 + 10000 = \boxed{11{,}100}$ elements.

(c) Cannot be determined. Each pairwise intersection has exactly one element, but the triple intersection may be empty or may contain that common element.

- Example with triple intersection $\{x\}$: $A_1 = \{x\} \cup B_1$, $A_2 = \{x\} \cup B_2$, $A_3 = \{x\} \cup B_3$ with $B_1, B_2, B_3$ disjoint of sizes 99, 999, 9999. Then the union has $11{,}100 - 3 + 1 = 11{,}098$ elements.
- Example with empty triple intersection: let $A_1\cap A_2 = \{x_{12}\}$, $A_1\cap A_3 = \{x_{13}\}$, $A_2\cap A_3 = \{x_{23}\}$ with the three elements distinct, and add disjoint remainders. Then the union has $11{,}100 - 3 + 0 = 11{,}097$ elements.

(d) Here $|A_i\cap A_j| = 2$ for each pair and $|A_1\cap A_2\cap A_3| = 1$, so the union has $11{,}100 - 6 + 1 = \boxed{11{,}095}$ elements.
