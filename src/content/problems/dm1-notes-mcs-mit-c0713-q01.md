---
id: "dm1-notes-mcs-mit-c0713-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 25
question_label: "Problem 15.25"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 713 / book p. 705)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 15.8
    id: dm1-notes-mcs-mit-c0663-q08

---

## Problem

Problem 15.25 (Counting trees).

What is the number $T_n$ of different trees that can be formed from a set of $n$ distinct vertices?$^9$ Cayley's formula gives the answer

$$T_n = n^{n-2}.$$

One way to derive this appears in Problem 15.8. This and three additional derivations are given by Aigner & Ziegler (1998), who comment that "the most beautiful of them all" is a counting argument due to Jim Pitman that we now describe.

Pitman's derivation counts in two different ways the number of different sequences of edges that can be added to an empty graph on $n$ vertices to form a rooted tree. One way to form such a sequence is to start with one of the $T_n$ possible unrooted trees, choose one of its $n$ vertices as root, and choose one of the $(n-1)!$ possible sequences in which to add its $n-1$ edges. Therefore, the total number of sequences that can be formed in this way is

$$T_n\, n(n-1)! = T_n\, n!.$$

Another way to count these edge sequences is to start with the empty graph and build up a spanning forest of rooted trees by adding edges in sequence. When $n-k$ edges have been added, the graph with these edges will be a spanning forest consisting of $k$ rooted trees. To add the next edge, we choose any vertex to be the root of a new tree. Then we add an edge between this new root and the root of any one of the $k-1$ subtrees that did not include the chosen vertex. So the next edge can be chosen in $n(k-1)$ ways to form a new spanning forest consisting of $k-1$ rooted trees.

Therefore, if one multiplies together the number of choices from the first step, the second step, etc., the total number of choices is

$$\prod_{k=2}^{n} n(k-1) = n^{n-1}(n-1)! = n^{n-2}\, n!.$$

Equating these two formulas for the number of edge sequences, we get $T_n\, n! = n^{n-2}\, n!$, and cancelling $n!$ we arrive at Cayley's formula

$$T_n = n^{n-2}.$$

Generalize Pitman's derivation to count the number of spanning forests consisting of $k$ rooted trees on $n$ vertices.

$^9$ From Double counting, wikipedia, Aug. 30, 2014. See also Prüfer Sequences

## Hint

Count sequences of $n-k$ edge additions that build a spanning forest of $k$ rooted trees in two ways: from a finished forest, and step by step. At the step where $j$ trees remain, there are $n(j-1)$ choices.

## Solution

Let $F(n,k)$ be the number of spanning forests of $k$ rooted trees on $n$ labeled vertices. A sequence that builds such a forest adds exactly $n-k$ edges.

Second way, step by step: when $j$ rooted trees are present, the next edge is chosen by picking any of the $n$ vertices as the new root and then any of the other $j-1$ trees to attach it to, so there are $n(j-1)$ choices. Since the process passes through $j=n, n-1, \ldots, k+1$,

$$\prod_{j=k+1}^{n} n(j-1) = n^{n-k}\, (n-1)(n-2)\cdots k = n^{n-k}\, \frac{(n-1)!}{(k-1)!}.$$

First way: take one of the $F(n,k)$ finished rooted forests. It has $n-k$ edges, and any ordering of those edges gives a valid construction sequence (at each step the edge being added joins two current components, and one of its endpoints can be taken as the new root while the other endpoint is the root of its component). Hence the number of sequences is $F(n,k)\,(n-k)!$.

Equating the two counts,

$$F(n,k)\,(n-k)! = n^{n-k}\, \frac{(n-1)!}{(k-1)!},$$

so

$$F(n,k) = \boxed{n^{n-k}\, \binom{n-1}{k-1}}.$$

The formula passes some checks. For $k=1$ it gives $n^{n-1}$, the number of rooted trees on $n$ vertices (each of the $T_n = n^{n-2}$ trees with one of $n$ roots), and for $k=n$ it gives $1$. A brute-force enumeration for $n=4$ gives $F(4,1)=64$, $F(4,2)=48$, $F(4,3)=12$, $F(4,4)=1$, matching the formula.
