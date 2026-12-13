---
id: "dm1-notes-mcs-mit-c0111-q001"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 1
question_label: "4.1"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0111-q001.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 126)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For any set $A$, let $\operatorname{pow}(A)$ be its power set, the set of all its subsets; note that $A$ is itself a member of $\operatorname{pow}(A)$. Let $\emptyset$ denote the empty set.

(a) The elements of $\operatorname{pow}(\{1, 2\})$ are:

(b) The elements of $\operatorname{pow}(\{\emptyset, \{\emptyset\}\})$ are:

(c) How many elements are there in $\operatorname{pow}(\{1, 2, \ldots, 8\})$?

## Hint

The power set of an $n$-element set has $2^n$ elements: each element is either included or not. For (b), remember that $\emptyset$ and $\{\emptyset\}$ are two distinct elements of the given set, so its power set has four members.

## Solution

(a) The subsets of $\{1, 2\}$ are $\emptyset$, $\{1\}$, $\{2\}$ and $\{1, 2\}$.

(b) Write $E = \emptyset$, so the given set is $\{E, \{E\}\}$. Its subsets are
$$\emptyset, \quad \{E\} = \{\emptyset\}, \quad \{\{E\}\} = \{\{\emptyset\}\}, \quad \{E, \{E\}\} = \{\emptyset, \{\emptyset\}\}.$$
So the elements are $\emptyset$, $\{\emptyset\}$, $\{\{\emptyset\}\}$ and $\{\emptyset, \{\emptyset\}\}$.

(c) $\{1, 2, \ldots, 8\}$ has $8$ elements, so $\operatorname{pow}(\{1, 2, \ldots, 8\})$ has $2^8 = \boxed{256}$ elements.

## Rubric Notes

(No rubric exists for this unit.)
