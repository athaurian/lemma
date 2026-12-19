---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q024"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 24
question_label: "10.1 Exercise 24"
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

a) Explain how graphs can be used to model electronic mail messages in a network. Should the edges be directed or undirected? Should multiple edges be allowed? Should loops be allowed?
b) Describe a graph that models the electronic mail sent in a network in a particular week.

## Hint

A message has a sender and one or more recipients, and the same pair of addresses can exchange many messages.

## Solution

a) Represent every e-mail address by a vertex. For each message, draw one directed edge from the sender's address to each recipient's address. The edges are directed because sender and recipient play different roles. Multiple edges are needed because the same pair of addresses can exchange many messages, and loops are allowed because a person can send a message to their own address (or include themselves in a recipient list). The model is therefore a directed multigraph, with an edge label recording the message or its time if desired.

b) For one week, take the directed multigraph whose vertices are the addresses active that week and whose edges are all messages sent during the week, one edge per recipient per message. Parallel edges record how many messages passed between two addresses, and the in-degree and out-degree of a vertex record how many messages it received and sent.
