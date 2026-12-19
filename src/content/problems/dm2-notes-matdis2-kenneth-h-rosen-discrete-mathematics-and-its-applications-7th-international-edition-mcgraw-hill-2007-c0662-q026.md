---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q026"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 26
question_label: "10.1 Exercise 26"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 672)"
rubric_files: []
has_diagram: false
---

## Problem

How can a graph that models e-mail messages sent in a network be used to find electronic mail mailing lists used to send the same message to many different e-mail addresses?

## Hint

A mailing list shows up as one sender with many outgoing edges carrying the same message, repeated message after message.

## Solution

A mailing list produces a star-shaped pattern: one vertex sends the same message to a large set of recipients, and the same set of recipients receives identical messages from that vertex repeatedly. Look for a vertex of high out-degree whose outgoing edges to a fixed group of recipients occur together for many messages, or equivalently for a set of vertices that always receive the same message from the same source. Subgroups that always co-occur in the recipient sets are the lists.
