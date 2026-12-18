---
id: "dm1-notes-mcs-mit-c0613-q42"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 42
question_label: "14.42"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 661)"
has_diagram: false
---

## Problem

Let $f, g$ be positive real-valued functions on finite, connected, simple graphs. We will extend the $O(\cdot)$ notation to such graph functions as follows: $f = O(g)$ iff there is a constant $c > 0$ such that

$$f(G) \le c\cdot g(G) \text{ for all connected simple graphs } G \text{ with more than one vertex.}$$

For each of the following assertions, state whether it is True or False and briefly explain your answer. You are not expected to offer a careful proof or detailed counterexample.

Reminder: $V(G)$ is the set of vertices and $E(G)$ is the set of edges of $G$, and $G$ is connected.

(a) $|V(G)| = O(|E(G)|)$.

(b) $|E(G)| = O(|V(G)|)$.

(c) $|V(G)| = O(\chi(G))$, where $\chi(G)$ is the chromatic number of $G$.

(d) $\chi(G) = O(|V(G)|)$.

## Hint

Use the extreme connected graphs. A tree has $|E| = |V|-1$ and chromatic number 2, while a complete graph has $|E| = |V|(|V|-1)/2$ and chromatic number $|V|$.

## Solution

(a) True. In a connected simple graph with $|V| \ge 2$, $|E| \ge |V|-1 \ge |V|/2$, so $|V| \le 2|E|$.

(b) False. For the complete graph $K_m$, $|E| = m(m-1)/2 = \Theta(|V|^2)$, which is not $O(|V|)$.

(c) False. For a path (tree) on $m$ vertices, $\chi = 2$ while $|V| = m$, so $|V|/\chi = m/2$ is unbounded.

(d) True. $\chi(G) \le |V(G)|$ always, since coloring every vertex with its own color is proper, so $\chi(G) = O(|V(G)|)$ with $c=1$.
