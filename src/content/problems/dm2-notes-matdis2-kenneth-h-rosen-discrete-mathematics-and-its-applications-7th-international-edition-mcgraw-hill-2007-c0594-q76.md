---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q76"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 76
question_label: "Exercise 17"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 611 / book p. 590)"
rubric_files: []
references:
  - kind: section
    label: "Table 8"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 610
    excerpt: >-
      TABLE 8 Flights. Columns Airline, Flight_number, Gate, Destination, Departure_time. Rows: (Nadir, 122, 34,
      Detroit, 08:10), (Acme, 221, 22, Denver, 08:17), (Acme, 122, 33, Anchorage, 08:22), (Acme, 323, 34, Honolulu,
      08:30), (Nadir, 199, 13, Detroit, 08:47), (Acme, 222, 22, Denver, 09:10), (Nadir, 322, 34, Detroit, 09:44).
has_diagram: false
has_illegible: false
---

## Problem

17. Display the table produced by applying the projection $P_{1,4}$ to Table 8.

## Hint

$P_{1,4}$ keeps the Airline and Destination columns, and a relation is a set, so repeated pairs appear only once.

## Solution

The first column of Table 8 is Airline and the fourth is Destination. Projecting the seven rows gives the pairs
$$(\text{Nadir}, \text{Detroit}), (\text{Acme}, \text{Denver}), (\text{Acme}, \text{Anchorage}), (\text{Acme}, \text{Honolulu}), (\text{Nadir}, \text{Detroit}), (\text{Acme}, \text{Denver}), (\text{Nadir}, \text{Detroit}),$$
and duplicates collapse because a relation is a set. The resulting table has four rows:

| Airline | Destination |
| ------- | ----------- |
| Nadir   | Detroit     |
| Acme    | Denver      |
| Acme    | Anchorage   |
| Acme    | Honolulu    |
