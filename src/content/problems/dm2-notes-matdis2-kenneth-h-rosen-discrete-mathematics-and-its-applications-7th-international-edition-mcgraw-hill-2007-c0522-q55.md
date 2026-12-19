---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q55"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 55
question_label: "Exercise 55"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q55.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 534)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 53"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q53"
  - kind: problem
    label: "Exercise 54"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q54"
has_diagram: false
has_illegible: false
---

## Problem

For each part of Exercise 54, use your algorithm from Exercise 53 to find the optimal schedule for talks so that the total number of attendees is maximized.

## Hint

Follow the reconstruction: include talk $j$ when $w_j + T(p(j)) \ge T(j-1)$, otherwise move to $j - 1$.

## Solution

Using the algorithm from Exercise 53 (ties are resolved in favor of including the talk):

a) talk 1, talk 3, talk 7, with $20 + 50 + 40 = 110$ attendees.

b) talk 1, talk 3, talk 7, with $100 + 10 + 30 = 140$ attendees. (There is a tie: talks 1 and 6 also give $100 + 40 = 140$.)

c) talk 1, talk 3, talk 7, with $2 + 8 + 10 = 20$ attendees.

d) talk 1, talk 6, with $10 + 30 = 40$ attendees.
