---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q44"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 44
question_label: "Exercise 44"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q44.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 534)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 43"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q43"
has_diagram: false
has_illegible: false
---

## Problem

Use Exercise 43 to give an upper bound on the number of moves required to solve the Reve's puzzle for all integers $n$ with $1 \le n \le 25$.

## Hint

For $n \le 25$ the parameter is at most 7, and the formula decreases as $n$ approaches $t_k$.

## Solution

For $1 \le n \le 25$ we have $k \le 7$, since $25 \le t_7 = 28$. Exercise 43 gives
$$R(n) \le \sum_{i=1}^{7} i2^{i-1} = 769,$$
because $(t_k - n)2^{k-1} \ge 0$.

Evaluating the exact values, the largest number of moves for $1 \le n \le 25$ is
$$R(25) = 769 - (28 - 25)2^6 = 769 - 192 = 577,$$
attained at $n = 25$. So 577 moves suffice for every $n \le 25$, and 769 is a cruder upper bound valid for the whole range.
