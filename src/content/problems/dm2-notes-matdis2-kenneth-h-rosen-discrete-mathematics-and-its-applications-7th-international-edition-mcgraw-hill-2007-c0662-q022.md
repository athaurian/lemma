---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q022"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 22
question_label: "10.1 Exercise 22"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 671)"
rubric_files: []
has_diagram: false
---

## Problem

Construct the call graph for a set of seven telephone numbers 555-0011, 555-1221, 555-1333, 555-8888, 555-2222, 555-0091, and 555-1200 if there were three calls from 555-0011 to 555-8888 and two calls from 555-8888 to 555-0011, two calls from 555-2222 to 555-0091, two calls from 555-1221 to each of the other numbers, and one call from 555-1333 to each of 555-0011, 555-1221, and 555-1200.

## Hint

Each call is one directed edge, so repeated calls between the same pair become parallel edges.

## Solution

Use one vertex per telephone number in a directed multigraph. The directed edges, with multiplicity, are:

- $3$ edges from 555-0011 to 555-8888, and $2$ from 555-8888 to 555-0011;
- $2$ edges from 555-2222 to 555-0091;
- $2$ edges from 555-1221 to each of the other six numbers;
- $1$ edge from 555-1333 to 555-0011, $1$ to 555-1221, and $1$ to 555-1200.

There are no loops, and parallel edges occur whenever the multiplicity above exceeds one.
