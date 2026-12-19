---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q001"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 1
question_label: "10.1 Exercise 1"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 670)"
rubric_files: []
has_diagram: false
---

## Problem

Draw graph models, stating the type of graph (from Table 1) used, to represent airline routes where every day there are four flights from Boston to Newark, two flights from Newark to Boston, three flights from Newark to Miami, two flights from Miami to Newark, one flight from Newark to Detroit, two flights from Detroit to Newark, three flights from Newark to Washington, two flights from Washington to Newark, and one flight from Washington to Miami, with

a) an edge between vertices representing cities that have a flight between them (in either direction).
b) an edge between vertices representing cities for each flight that operates between them (in either direction).
c) an edge between vertices representing cities for each flight that operates between them (in either direction), plus a loop for a special sightseeing trip that takes off and lands in Miami.
d) an edge from a vertex representing a city where a flight starts to the vertex representing the city where it ends.
e) an edge for each flight from a vertex representing a city where the flight begins to the vertex representing the city where the flight ends.

## Hint

First summarize the flights as an adjacency table: Boston and Newark are joined by 6 flights (4 one way, 2 the other), Newark and Miami by 5, Newark and Detroit by 3, Newark and Washington by 5, and Washington and Miami by 1. Whether directions and repetitions are kept decides the graph type.

## Solution

Let the vertices be $B$ (Boston), $N$ (Newark), $M$ (Miami), $D$ (Detroit) and $W$ (Washington).

a) A simple undirected graph with edges $\{B,N\}$, $\{N,M\}$, $\{N,D\}$, $\{N,W\}$, $\{W,M\}$.

b) An undirected multigraph with $6$ edges between $B$ and $N$, $5$ between $N$ and $M$, $3$ between $N$ and $D$, $5$ between $N$ and $W$, and $1$ between $W$ and $M$.

c) The multigraph of (b) together with a loop at $M$, that is, a pseudograph.

d) A simple directed graph with arcs $B \to N$, $N \to B$, $N \to M$, $M \to N$, $N \to D$, $D \to N$, $N \to W$, $W \to N$, $W \to M$ (one arc per ordered pair of cities that has at least one flight).

e) A directed multigraph with $4$ arcs $B \to N$, $2$ arcs $N \to B$, $3$ arcs $N \to M$, $2$ arcs $M \to N$, $1$ arc $N \to D$, $2$ arcs $D \to N$, $3$ arcs $N \to W$, $2$ arcs $W \to N$, and $1$ arc $W \to M$.
