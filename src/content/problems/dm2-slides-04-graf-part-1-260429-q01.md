---
id: dm2-slides-04-graf-part-1-260429-q01
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 2 - 04 Graf (Part 1)
paper_slug: dm2-slides-04-graf-part-1-260429
question_number: 1
question_label: Contoh
points: null
language: id
topics:
- graphs
difficulty: 1
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf (Part 1) 260429.pdf (p. 7)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide worked example. The deck prints no academic year, term, or point weights.
- The answer on p. 8 is a drawing, so the solution describes both drawings in text.
duplicate_of: dm2-slides-04-graf-part-1-q01
also_appeared_in:
- dm2-slides-04-graf-part-1-q01
---

## Problem

Diberikan sebuah himpunan verteks berupa nama kota dan edge berupa jalur yang menghubungkan dua kota yaitu:

- $V = \{$ Jakarta, Surabaya, Balikpapan, Makassar, Jayapura $\}$
- $E = \{$ (Jakarta, Balikpapan), (Jakarta, Surabaya), (Surabaya, Balikpapan), (Surabaya, Makasar), (Makassar, Jayapura) $\}$

Bagaimanakah visualisasi dari graf $(V,E)$?

## Hint

Draw one node per city in $V$ and one line per pair in $E$. For a directed graph each pair $(u, v)$ becomes an arrow from $u$ to $v$.

## Solution

Place the five cities as labelled nodes and join exactly the pairs listed in $E$.

As an undirected graph the drawing has five edges:

- Jakarta to Balikpapan
- Jakarta to Surabaya
- Surabaya to Balikpapan
- Surabaya to Makassar
- Makassar to Jayapura

The slide lays the nodes out roughly like a map of Indonesia, with Jakarta at the left, Surabaya below it, Balikpapan above, and Makassar and Jayapura to the right.

As a directed graph every pair $(u, v)$ becomes an arrow $u \to v$:

- Jakarta $\to$ Balikpapan
- Jakarta $\to$ Surabaya
- Surabaya $\to$ Balikpapan
- Surabaya $\to$ Makassar
- Makassar $\to$ Jayapura

The slide shows both drawings, first the undirected graph, then the directed graph with arrowheads. The edge list spells Makassar as Makasar in one place while $V$ spells it Makassar.