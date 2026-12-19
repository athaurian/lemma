---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q99"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 54
question_label: "54"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A diagnostic message can be sent out over a computer network to perform tests over all links and in all devices. What sort of paths should be used to test all links? To test all devices?

## Hint

Testing links means traversing every edge; testing devices means visiting every vertex.

## Solution

Model the network as a connected graph with devices as vertices and links as edges.

- To test all links, the message must traverse every edge exactly once, so it should follow an Euler circuit (if every device has even degree) or an Euler path (if exactly two devices have odd degree, starting and ending at those two).
- To test all devices, the message must visit every vertex exactly once, so it should follow a Hamilton circuit (if one exists) or a Hamilton path.
