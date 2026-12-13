---
id: "dm1-notes-mcs-mit-c0663-q21"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 21
question_label: "15.21"
points: null
language: "en"
topics:
  - "counting-rules"
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q21.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 710)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

This problem is about binary relations on the set of integers in the interval $[1::n]$ and digraphs whose vertex set is $[1::n]$.

(a) How many digraphs are there?

(b) How many simple graphs are there?

(c) How many asymmetric binary relations are there?

(d) How many linear strict partial orders are there?

## Hint

(a) Each ordered pair may or may not be an arc. (b) Each unordered pair may or may not be an edge. (c) For each unordered pair, choose one direction or neither. (d) A linear strict partial order is a total order of the elements.

## Solution

(a) A digraph on $[1::n]$ allows a directed edge for each of the $n^2$ ordered pairs (including loops), independently. So there are
$$\boxed{2^{n^2}}$$
digraphs.

(b) A simple graph has no loops and at most one undirected edge per pair, and there are $\binom{n}{2}$ unordered pairs. So there are
$$\boxed{2^{\binom{n}{2}}}$$
simple graphs.

(c) An asymmetric relation has no loops and, for each unordered pair $\{x,y\}$, at most one of $(x,y)$ and $(y,x)$. Each of the $\binom{n}{2}$ pairs has 3 options (either direction or neither), so there are
$$\boxed{3^{\binom{n}{2}}}$$
asymmetric relations.

(d) A linear strict partial order is a transitive, asymmetric relation in which every two distinct elements are comparable, which is exactly a strict total order. Choosing such an order is the same as choosing a permutation of the $n$ elements, so there are
$$\boxed{n!}$$
of them.
