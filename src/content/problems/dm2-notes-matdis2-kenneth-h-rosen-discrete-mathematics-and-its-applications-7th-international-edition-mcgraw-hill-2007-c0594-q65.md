---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q65"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 65
question_label: "Exercise 6"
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
    label: "Table 7"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 609
    excerpt: >-
      TABLE 7 Teaching_schedule. Columns Professor, Department, Course_number, Room, Time. Rows: (Cruz, Zoology,
      335, A100, 9:00 a.m.), (Cruz, Zoology, 412, A100, 8:00 a.m.), (Farber, Psychology, 501, A100, 3:00 p.m.),
      (Farber, Psychology, 617, A110, 11:00 a.m.), (Grammer, Physics, 544, B505, 4:00 p.m.), (Rosen, Computer
      Science, 518, N521, 2:00 p.m.), (Rosen, Mathematics, 575, N502, 3:00 p.m.).
has_diagram: false
has_illegible: false
---

## Problem

6. Assuming that no new $n$-tuples are added, find a composite key with two fields containing the Professor field for the database in Table 7.

## Hint

Try pairs of columns that include Professor and check each pair for repeated value combinations in the rows of Table 7.

## Solution

The pair (Professor, Course_number) is a composite key. The seven pairs
$$(\text{Cruz}, 335), (\text{Cruz}, 412), (\text{Farber}, 501), (\text{Farber}, 617), (\text{Grammer}, 544), (\text{Rosen}, 518), (\text{Rosen}, 575)$$
are all distinct, so the two fields together determine each 5-tuple.

The pair (Professor, Department) is not a key, because $(\text{Cruz}, \text{Zoology})$ occurs twice, and (Professor, Room) is not a key, because $(\text{Cruz}, \text{A100})$ occurs twice. The pair (Professor, Time) is a key, but only because Time alone is already a primary key.
