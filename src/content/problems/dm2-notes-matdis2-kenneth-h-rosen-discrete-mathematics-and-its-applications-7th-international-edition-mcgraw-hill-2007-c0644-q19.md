---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q19"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 19
question_label: "9.6 #19"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q19.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 651 / book p. 630)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

19. Find the lexicographic ordering of the bit strings 0, 01, 11, 001, 010, 011, 0001, and 0101 based on the ordering $0 < 1$.

## Hint

Treat each bit string as a word over the ordered alphabet $\{0, 1\}$ and sort as in a dictionary, where a prefix precedes any longer string that extends it.

## Solution

$$0, 0001, 001, 01, 010, 0101, 011, 11$$

For example, $001 \prec 01$ because at the second character $0 < 1$, and $01 \prec 010$ because $01$ is a prefix of $010$.
