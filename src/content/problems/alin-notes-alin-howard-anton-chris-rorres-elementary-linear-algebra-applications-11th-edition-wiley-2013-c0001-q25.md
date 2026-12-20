---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 24 / book p. 10)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that a certain diet calls for 7 units of fat, 9 units of protein, and 16 units of carbohydrates for the main meal, and suppose that an individual has three possible foods to choose from to meet these requirements:

Food 1: Each ounce contains 2 units of fat, 2 units of protein, and 4 units of carbohydrates.

Food 2: Each ounce contains 3 units of fat, 1 unit of protein, and 2 units of carbohydrates.

Food 3: Each ounce contains 1 unit of fat, 3 units of protein, and 5 units of carbohydrates.

Let $x$, $y$, and $z$ denote the number of ounces of the first, second, and third foods that the dieter will consume at the main meal. Find (but do not solve) a linear system in $x$, $y$, and $z$ whose solution tells how many ounces of each food must be consumed to meet the diet requirements.

## Hint

Add the contributions of each food to each nutrient separately, one equation per nutrient.

## Solution

Fat: $2x + 3y + z = 7$.

Protein: $2x + y + 3z = 9$.

Carbohydrates: $4x + 2y + 5z = 16$.

So the system is
$$\begin{aligned} 2x + 3y + z &= 7 \\ 2x + y + 3z &= 9 \\ 4x + 2y + 5z &= 16 \end{aligned}$$