---
id: dm2-slides-04-graf-part-1-q01
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 2 - Graf (Part 1)
paper_slug: dm2-slides-04-graf-part-1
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
- previous-years/ik-22/semester-2/Matematika Diskrit 2/04 - Graf (Part 1).pdf (p. 7)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide worked example. The deck prints no academic year, term, or point weights.
duplicate_of: null
also_appeared_in:
- dm2-slides-04-graf-part-1-260429-q01
---

## Problem

Diberikan sebuah himpunan verteks berupa nama kota dan edge berupa jalur yang menghubungkan dua kota yaitu:

- $V = \{$ Jakarta, Surabaya, Balikpapan, Makassar, Jayapura $\}$
- $E = \{$ (Jakarta, Balikpapan), (Jakarta, Surabaya), (Surabaya, Balikpapan), (Surabaya, Makasar), (Makassar, Jayapura) $\}$

Bagaimanakah visualisasi dari graf $(V,E)$?

## Hint

Draw one node per city in $V$ and one line per pair in $E$. For a directed graph, each pair becomes an arrow from its first entry to its second.

## Solution

Place the five cities as labelled nodes and connect the pairs listed in $E$. As an undirected graph the drawing has these edges:

- Jakarta to Balikpapan
- Jakarta to Surabaya
- Surabaya to Balikpapan
- Surabaya to Makassar
- Makassar to Jayapura

A natural layout places each city roughly at its geographic position on a map of Indonesia.

Read as a directed graph, each pair $(u, v)$ becomes an arrow from $u$ to $v$:

- Jakarta $\to$ Balikpapan
- Jakarta $\to$ Surabaya
- Surabaya $\to$ Balikpapan
- Surabaya $\to$ Makassar
- Makassar $\to$ Jayapura

The slide shows both drawings, first the undirected graph and then the directed version with arrowheads. The slide spells Makassar as Makasar inside $E$.