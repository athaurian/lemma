---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es95"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q125.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 538 / book p. 524)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose $A$ is a $200 \times 500$ matrix. How many numbers must be stored in the rank 100 approximation of $A$? Compare this with the number of entries of $A$.

## Hint

A rank $r$ approximation of an $m \times n$ matrix stores $r(m + n + 1)$ numbers.

## Solution

For $m = 200$, $n = 500$ and $r = 100$:
$$r(m + n + 1) = 100(200 + 500 + 1) = 70{,}100 \text{ numbers}.$$
The full matrix has
$$mn = 200 \times 500 = 100{,}000 \text{ entries}.$$
So the rank 100 approximation stores $70{,}100$ numbers instead of $100{,}000$, a saving of $29{,}900$ numbers, about a $30\%$ compression.
