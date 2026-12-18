---
id: "dm1-notes-mcs-mit-c0713-q13"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 37
question_label: "Problem 15.37"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q13.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 720-721 / book pp. 712-713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.37.

Let $C_{41}$ be the graph with vertices $\{0,1,\ldots,40\}$ and edges

$$\langle 0-1 \rangle, \langle 1-2 \rangle, \ldots, \langle 39-40 \rangle, \langle 40-0 \rangle,$$

and let $K_{41}$ be the complete graph on the same set of 41 vertices.

You may answer the following questions with formulas involving exponents, binomial coefficients, and factorials.

(a) How many edges are there in $K_{41}$?

(b) How many isomorphisms are there from $K_{41}$ to $K_{41}$?

(c) How many isomorphisms are there from $C_{41}$ to $C_{41}$?

(d) What is the chromatic number $\chi(K_{41})$?

(e) What is the chromatic number $\chi(C_{41})$?

(f) How many edges are there in a spanning tree of $K_{41}$?

(g) A graph is created by adding a single edge between nonadjacent vertices of a tree with 41 vertices. What is the largest number of cycles the graph might have?

(h) What is the smallest number of leaves possible in a spanning tree of $K_{41}$?

(i) What is the largest number of leaves possible in a spanning tree of $K_{41}$?

(j) How many spanning trees does $C_{41}$ have?

(k) How many spanning trees does $K_{41}$ have?

(l) How many length-10 paths are there in $K_{41}$?

(m) How many length-10 cycles are there in $K_{41}$?

## Hint

Isomorphisms are bijections preserving edges. A chromatic number is the minimum number of colors. For spanning trees use Cayley's formula $n^{n-2}$ and the fact that deleting one edge of a cycle gives a spanning tree. Length-$k$ objects in $K_n$ are ordered sequences of $k+1$ distinct vertices for paths.

## Solution

(a) $\binom{41}{2} = \boxed{820}$ edges.

(b) An isomorphism of complete graphs is any permutation of the vertices, so there are $\boxed{41!}$ of them.

(c) The automorphisms of a cycle $C_n$ are the $n$ rotations and $n$ reflections, so $C_{41}$ has $2\cdot 41 = \boxed{82}$.

(d) Every pair of vertices of $K_{41}$ is adjacent, so $\chi(K_{41}) = \boxed{41}$.

(e) An odd cycle needs three colors, and three suffice for any cycle, so $\chi(C_{41}) = \boxed{3}$.

(f) A spanning tree of the 41 vertices has $41-1 = \boxed{40}$ edges.

(g) Adding one edge between two nonadjacent vertices of a tree closes exactly one cycle, so the graph has exactly one cycle and the largest number is $\boxed{1}$. (That unique cycle can have as many as 41 edges when the tree is a path.)

(h) Every spanning tree with at least two vertices has at least 2 leaves, and a Hamiltonian path of $K_{41}$ achieves 2, so the minimum is $\boxed{2}$.

(i) A star centered at one vertex has all other 40 vertices as leaves, so the maximum is $\boxed{40}$.

(j) $C_{41}$ is a cycle with 41 edges, and deleting any one edge gives a spanning tree, so it has $\boxed{41}$ spanning trees.

(k) By Cayley's formula, $K_{41}$ has $41^{41-2} = \boxed{41^{39}}$ spanning trees.

(l) A length-10 path in $K_{41}$ is a sequence of 11 distinct vertices, so there are

$$41\cdot 40\cdots 31 = \boxed{\frac{41!}{30!}}$$

of them. (If a path is identified with its reversal, as a subgraph, the count is $41!/(2\cdot 30!)$.)

(m) A length-10 cycle uses 10 distinct vertices. Choose them and arrange them cyclically:

$$\binom{41}{10}\cdot\frac{9!}{2} = \boxed{\frac{41!}{20\cdot 31!}}.$$

(If cycles are counted as closed walks, each cycle is counted 20 times and the count is $41!/31!$.)
