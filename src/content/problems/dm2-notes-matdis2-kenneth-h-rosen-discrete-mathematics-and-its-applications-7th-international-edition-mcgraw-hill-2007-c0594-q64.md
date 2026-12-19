---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q64"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 64
question_label: "Exercise 5"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 610 / book p. 589)"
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

5. Assuming that no new $n$-tuples are added, find a composite key with two fields containing the Airline field for the database in Table 8.

## Hint

Try pairs of columns that include Airline and check each pair for repeated value combinations in the rows of Table 8.

## Solution

The pair (Airline, Flight_number) is a composite key. The seven pairs are
$$(\text{Nadir}, 122), (\text{Acme}, 221), (\text{Acme}, 122), (\text{Acme}, 323), (\text{Nadir}, 199), (\text{Acme}, 222), (\text{Nadir}, 322),$$
and they are all distinct, so the two fields together determine each 5-tuple.

The pair (Airline, Gate) is not a key, because $(\text{Acme}, 22)$ occurs twice (flights 221 and 222) and $(\text{Nadir}, 34)$ occurs twice (flights 122 and 322). Likewise (Airline, Destination) is not a key, because $(\text{Acme}, \text{Denver})$ occurs twice. The pair (Airline, Departure_time) is a key, but only because Departure_time alone is already a primary key.
