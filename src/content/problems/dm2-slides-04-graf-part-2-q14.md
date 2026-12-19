---
id: "dm2-slides-04-graf-part-2-q14"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 14
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q14.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 34)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide lists six vertex cuts and five edge cuts and asks 'ada lagi?'. The script enumerates all inclusion-minimal cuts: the vertex list is complete, and 16 further minimal edge cuts of size 3 or 4 exist."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Tuliskan semua vertex cut dari graf X. Tuliskan semua edge cut dari graf X.

![Graf X dengan tujuh verteks](/diagrams/dm2-slides-04-graf-part-2-q14-fig1.svg)

## Hint

A vertex cut is a set of vertices whose removal disconnects the graph. Look for minimal sets, and remember that a graph can have many cuts of different sizes.

## Solution

**Vertex cuts**, minimal by inclusion:

$$\{b,g\}, \{b,f\}, \{c,e\}, \{c,f\}, \{c,g\}, \{d,f\}.$$

This is exactly the slide's list, and the answer to its "ada lagi?" is no: these six sets are all of them.

**Edge cuts.** The minimum edge cuts (size 2) are the five sets on the slide:

$$\{(a,b),(a,g)\}, \{(b,c),(g,f)\}, \{(c,d),(f,e)\}, \{(c,d),(d,e)\}, \{(d,e),(f,e)\}.$$

There are 16 further inclusion-minimal edge cuts of size 3 or 4, so the answer to "ada lagi?" is yes:
$\{(a,b),(b,c),(b,g)\}$,
$\{(a,b),(b,g),(c,d),(c,f)\}$,
$\{(a,b),(b,g),(c,f),(d,e)\}$,
$\{(a,b),(b,g),(c,f),(f,e)\}$,
$\{(a,b),(b,g),(g,f)\}$,
$\{(a,g),(b,c),(b,g)\}$,
$\{(a,g),(b,g),(c,d),(c,f)\}$,
$\{(a,g),(b,g),(c,f),(d,e)\}$,
$\{(a,g),(b,g),(c,f),(f,e)\}$,
$\{(a,g),(b,g),(g,f)\}$,
$\{(b,c),(c,d),(c,f)\}$,
$\{(b,c),(c,f),(d,e)\}$,
$\{(b,c),(c,f),(f,e)\}$,
$\{(c,d),(c,f),(g,f)\}$,
$\{(c,f),(d,e),(g,f)\}$,
$\{(c,f),(g,f),(f,e)\}$.
