---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q63"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 63
question_label: "Exercise 4"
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
    label: "Table 3"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 608
    excerpt: >-
      TABLE 3 Enrollments. Columns Student, Major, Course. Rows: (Glauser, Biology, BI 290), (Glauser, Biology, MS
      475), (Glauser, Biology, PY 410), (Marcus, Mathematics, MS 511), (Marcus, Mathematics, MS 603), (Marcus,
      Mathematics, CS 322), (Miller, Computer Science, MS 575), (Miller, Computer Science, CS 455).
  - kind: section
    label: "Table 5"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 609
    excerpt: >-
      TABLE 5 Teaching_assignments. Columns Professor, Department, Course_number. Rows: (Cruz, Zoology, 335), (Cruz,
      Zoology, 412), (Farber, Psychology, 501), (Farber, Psychology, 617), (Grammer, Physics, 544), (Grammer,
      Physics, 551), (Rosen, Computer Science, 518), (Rosen, Mathematics, 575).
  - kind: section
    label: "Table 6"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 609
    excerpt: >-
      TABLE 6 Class_schedule. Columns Course_number, Room, Time. Rows: (518, N521, 2:00 p.m.), (575, N502, 3:00
      p.m.), (611, N521, 4:00 p.m.), (544, B505, 4:00 p.m.), (501, A100, 3:00 p.m.), (617, A110, 11:00 a.m.), (335,
      A100, 9:00 a.m.), (412, A100, 8:00 a.m.).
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

4. Assuming that no new $n$-tuples are added, find all the primary keys for the relations displayed in

a) Table 3.

b) Table 5.

c) Table 6.

d) Table 8.

## Hint

A domain is a primary key exactly when no two tuples of the table share the same value in that domain, so scan each column for repeated entries.

## Solution

A domain is a primary key exactly when its column contains no repeated value.

a) In Table 3, Course is the only primary key. Student repeats (Glauser occurs three times) and Major repeats (Biology, Mathematics, and Computer Science each occur more than once).

b) In Table 5, Course_number is the only primary key. Professor repeats (each professor appears twice) and Department repeats (Zoology, Psychology, and Physics each appear twice).

c) In Table 6, Course_number is the only primary key. Room repeats (A100 three times, N521 twice) and Time repeats (4:00 p.m. twice).

d) In Table 8, Departure_time is the only primary key. Airline repeats (Nadir three times, Acme four times), Flight_number repeats (122 twice), Gate repeats (34 three times, 22 twice), and Destination repeats (Detroit three times, Denver twice).
