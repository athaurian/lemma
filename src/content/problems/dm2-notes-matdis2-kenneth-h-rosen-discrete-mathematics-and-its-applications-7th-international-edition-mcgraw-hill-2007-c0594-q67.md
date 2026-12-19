---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q67"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 67
question_label: "Exercise 8"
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
has_diagram: false
has_illegible: false
---

## Problem

8. The 4-tuples in a 4-ary relation represent these attributes of published books: title, ISBN, publication date, number of pages.

a) What is a likely primary key for this relation?

b) Under what conditions would (title, publication date) be a composite key?

c) Under what conditions would (title, number of pages) be a composite key?

## Hint

A primary key must be unique for every book, and a composite key must be unique as a combination of its fields.

## Solution

a) ISBN, because each edition of a book has its own unique ISBN.

b) (title, publication date) is a composite key when no two books in the relation have both the same title and the same publication date.

c) (title, number of pages) is a composite key when no two books in the relation have both the same title and the same number of pages.
