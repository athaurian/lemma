---
id: "dm2-slides-04-graf-part-2-q11"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 11
question_label: "Latihan"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q11.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 28)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide gives no answer for this exercise, so the classification is derived here and checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Tentukan apakah graf-graf berikut ini adalah graf terhubung kuat atau hanya terhubung:

![Tiga graf berarah a), b), c)](/diagrams/dm2-slides-04-graf-part-2-q11-fig1.svg)

## Hint

A directed graph is strongly connected when every vertex can reach every other vertex. Otherwise check whether the underlying undirected graph is connected.

## Solution

**(a)** Edges $a\to f$, $f\to b$, $b\to e$, $e\to c$, $c\to d$. This is a directed path, so the underlying graph is connected, but nothing can be reached from $d$ and no vertex reaches $a$: **hanya terhubung** (weakly connected), not strongly connected.

**(b)** Edges $a\to b$, $b\to c$, $c\to a$, $c\to d$, $d\to e$, $e\to f$, $f\to a$, $e\to b$. The directed cycle $a\to b\to c\to d\to e\to f\to a$ passes through every vertex, so each vertex reaches every other by following the cycle: **terhubung kuat** (strongly connected).

**(c)** Edges $a\to g$, $g\to b$, $g\to c$, $g\to f$, $c\to e$, $c\to d$, $f\to e$. The underlying graph is connected, but $a$ has in-degree 0, so no vertex reaches $a$, and $d$, $e$ have out-degree 0: **hanya terhubung** (weakly connected), not strongly connected.
