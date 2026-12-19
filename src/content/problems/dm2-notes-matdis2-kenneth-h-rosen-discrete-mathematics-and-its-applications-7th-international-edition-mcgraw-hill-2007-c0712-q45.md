---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q45"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 66
question_label: "66"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q45.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that you have a three-gallon jug and a five-gallon jug. You may fill either jug with water, you may empty either jug, and you may transfer water from either jug into the other jug. Use a path in a directed graph to show that you can end up with a jug containing exactly one gallon. [Hint: Use an ordered pair $(a, b)$ to indicate how much water is in each jug. Represent these ordered pairs by vertices. Add an edge for each allowable operation with the jugs.]

## Hint

From $(0,0)$: fill the 3-jug, pour it into the 5-jug, fill the 3-jug again, and pour into the 5-jug until it is full, leaving one gallon in the 3-jug.

## Solution

Use vertices $(a, b)$ with $0 \le a \le 3$, $0 \le b \le 5$ and a directed edge for each operation (fill 3, fill 5, empty 3, empty 5, pour 3 into 5, pour 5 into 3). The path
$$(0,0) \to (3,0) \to (0,3) \to (3,3) \to (1,5)$$
is legal. Fill the 3-jug and pour it into the 5-jug, then fill the 3-jug again and pour from it into the 5-jug until the 5-jug is full. This transfers 2 gallons and leaves exactly $\boxed{1}$ gallon in the 3-jug.

## Verification Note

The script below runs breadth-first search on the jug graph and confirms that a state with exactly one gallon is reached in 4 operations.
