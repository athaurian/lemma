---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q96"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 51
question_label: "51"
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

Express Fleury's algorithm in pseudocode.

## Hint

Walk from an arbitrary vertex, always preferring a non-cut edge of the remaining graph.

## Solution

```
procedure Fleury(G : connected multigraph with all degrees even)
  v := any vertex of G
  trail := [v]
  H := G
  while H has an edge do
    if some edge e = {v, w} of H is not a cut edge of H then
      choose one such non-cut edge e
    else
      choose any edge e = {v, w} of H     // all are bridges here
    remove e from H
    v := w
    append v to trail
  return trail
```

The rule is Fleury's: never choose a cut edge of the remaining graph unless there is no alternative.
