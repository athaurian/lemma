---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q72"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 72
question_label: "Exercise 13"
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

13. What do you obtain when you apply the selection operator $\sigma_C$, where $C$ is the condition $(\text{Airline} = \text{Nadir}) \vee (\text{Destination} = \text{Denver})$, to the database in Table 8?

## Hint

Keep every row of Table 8 that satisfies at least one of the two conditions.

## Solution

The rows with Airline = Nadir are
$$(\text{Nadir}, 122, 34, \text{Detroit}, \text{08:10}),\quad (\text{Nadir}, 199, 13, \text{Detroit}, \text{08:47}),\quad (\text{Nadir}, 322, 34, \text{Detroit}, \text{09:44}),$$
and the rows with Destination = Denver are
$$(\text{Acme}, 221, 22, \text{Denver}, \text{08:17}),\quad (\text{Acme}, 222, 22, \text{Denver}, \text{09:10}).$$
No row satisfies both conditions, so the result is the union of these two lists, a relation with five 5-tuples.
