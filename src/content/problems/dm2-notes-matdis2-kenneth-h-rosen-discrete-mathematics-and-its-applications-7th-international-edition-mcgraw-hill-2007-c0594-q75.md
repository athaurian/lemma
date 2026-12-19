---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q75"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 75
question_label: "Exercise 16"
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

16. Display the table produced by applying the projection $P_{1,2,4}$ to Table 8.

## Hint

The projection $P_{1,2,4}$ keeps the 1st, 2nd, and 4th components of each row of Table 8, that is, Airline, Flight_number, and Destination.

## Solution

Keeping the first, second, and fourth columns of Table 8 gives:

| Airline | Flight_number | Destination |
| ------- | ------------- | ----------- |
| Nadir   | 122           | Detroit     |
| Acme    | 221           | Denver      |
| Acme    | 122           | Anchorage   |
| Acme    | 323           | Honolulu    |
| Nadir   | 199           | Detroit     |
| Acme    | 222           | Denver      |
| Nadir   | 322           | Detroit     |

All seven resulting 3-tuples are distinct, so no row is lost.
