---
id: "dm1-notes-mcs-mit-c0663-q05"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 5
question_label: "15.5"
points: null
language: "en"
topics:
  - "counting-rules"
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q05.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 703)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A license plate consists of either:

- 3 letters followed by 3 digits (standard plate)
- 5 letters (vanity plate)
- 2 characters, letters or numbers (big shot plate)

Let $L$ be the set of all possible license plates.

(a) Express $L$ in terms of
$$A = \{A, B, C, \ldots, Z\}$$
$$D = \{0, 1, 2, \ldots, 9\}$$
using unions ($\cup$) and set products ($\times$).

(b) Compute $|L|$, the number of different license plates, using the sum and product rules.

## Hint

Each plate format is a set product, and the three formats have different lengths, so the sets are disjoint.

## Solution

(a) A standard plate is a triple of letters followed by a triple of digits, a vanity plate is a 5-tuple of letters, and a big shot plate is a pair of characters from $A \cup D$. Hence
$$L = \boxed{(A^3 \times D^3) \cup A^5 \cup (A \cup D)^2}.$$

(b) The three sets are pairwise disjoint because their strings have lengths 6, 5 and 2 respectively. By the Product Rule,
$$|A^3 \times D^3| = 26^3 \cdot 10^3 = 17{,}576{,}000,$$
$$|A^5| = 26^5 = 11{,}881{,}376,$$
$$|(A \cup D)^2| = 36^2 = 1{,}296.$$
By the Sum Rule,
$$|L| = 17{,}576{,}000 + 11{,}881{,}376 + 1{,}296 = \boxed{29{,}458{,}672}.$$
